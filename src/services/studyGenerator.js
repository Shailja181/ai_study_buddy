import { CURATED_TOPICS } from '../data/sampleTopics.js';
import { getAiConfig } from '../utils/storage.js';

const STOP_WORDS = new Set([
  'about', 'above', 'after', 'again', 'against', 'all', 'also', 'always', 'among',
  'and', 'another', 'any', 'are', 'around', 'because', 'been', 'before', 'being',
  'below', 'between', 'both', 'but', 'call', 'called', 'can', 'cannot', 'could',
  'does', 'doing', 'done', 'down', 'during', 'each', 'either', 'enough', 'even',
  'every', 'example', 'examples', 'first', 'for', 'from', 'further', 'get', 'give',
  'goes', 'going', 'good', 'great', 'had', 'has', 'have', 'having', 'help', 'here',
  'hers', 'herself', 'high', 'him', 'himself', 'his', 'how', 'however', 'important',
  'into', 'its', 'itself', 'just', 'keep', 'known', 'large', 'last', 'learn', 'less',
  'like', 'made', 'make', 'makes', 'many', 'may', 'mean', 'means', 'might', 'more',
  'most', 'much', 'must', 'name', 'need', 'new', 'next', 'not', 'note', 'notes',
  'now', 'often', 'one', 'only', 'other', 'others', 'our', 'out', 'over', 'own',
  'part', 'parts', 'people', 'process', 'same', 'see', 'several', 'she', 'should',
  'show', 'shows', 'since', 'small', 'some', 'such', 'take', 'takes', 'than',
  'that', 'the', 'their', 'them', 'then', 'there', 'these', 'they', 'thing',
  'things', 'think', 'this', 'those', 'though', 'three', 'through', 'time', 'today',
  'together', 'too', 'two', 'under', 'until', 'used', 'uses', 'using', 'usually',
  'very', 'want', 'was', 'way', 'ways', 'well', 'were', 'what', 'when', 'where',
  'whether', 'which', 'while', 'who', 'whole', 'whose', 'why', 'will', 'with',
  'within', 'without', 'work', 'works', 'world', 'would', 'you', 'your'
]);

/**
 * Find a matching curated topic by exact or fuzzy keyword inclusion.
 */
function findCuratedMatch(topic, notes) {
  const haystack = `${topic || ''} ${notes ? notes.slice(0, 140) : ''}`.toLowerCase().trim();
  if (!haystack) return null;

  for (const entry of CURATED_TOPICS) {
    if (entry.aliases.some((alias) => haystack.includes(alias))) {
      return entry;
    }
  }
  return null;
}

/**
 * Split raw notes into clean, readable sentences or bullet points.
 */
function parseSentences(notes) {
  return notes
    .replace(/\r\n/g, '\n')
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.replace(/^[-*•\d.)\s]+/, '').trim())
    .filter((s) => s.length >= 20);
}

/**
 * Extract meaningful keywords from student notes.
 */
function extractKeywords(notes, topic) {
  const counts = new Map();
  const topicWords = new Set(
    (topic || '')
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 2)
  );

  // Boost capitalized multi-letter terms or terms before "is/are/refers to"
  const defMatches = [...notes.matchAll(/\b([A-Z][a-zA-Z-]{2,}(?:\s+[A-Z][a-zA-Z-]{2,})?)\b/g)];
  for (const m of defMatches) {
    const term = m[1].trim();
    const lower = term.toLowerCase();
    if (!STOP_WORDS.has(lower) && term.length <= 28) {
      counts.set(term, (counts.get(term) || 0) + 3);
    }
  }

  const words = notes.match(/\b[a-zA-Z][a-zA-Z-]{3,}\b/g) || [];
  for (const raw of words) {
    const lower = raw.toLowerCase();
    if (STOP_WORDS.has(lower)) continue;
    const score = topicWords.has(lower) ? 1.5 : 1;
    const display = counts.has(raw) ? raw : lower;
    counts.set(display, (counts.get(display) || 0) + score);
  }

  const sorted = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([word]) => word);

  const unique = [];
  const seenLower = new Set();
  for (const term of sorted) {
    const lower = term.toLowerCase();
    if (!seenLower.has(lower)) {
      seenLower.add(lower);
      unique.push(term);
    }
    if (unique.length >= 6) break;
  }

  return unique.length > 0 ? unique : [topic || 'Core Concept', 'Key Principle', 'Application'];
}

/**
 * Shuffle an array deterministically enough for varied quiz options while tracking correct option.
 */
function buildMcqOptions(correct, distractors) {
  const pool = [correct];
  for (const d of distractors) {
    if (d && !pool.some((item) => item.toLowerCase() === d.toLowerCase())) {
      pool.push(d);
    }
    if (pool.length === 4) break;
  }

  const fallbacks = [
    'None of the concepts mentioned in the study notes',
    'An unrelated process that occurs independently',
    'A temporary side effect with no lasting impact',
    'The exact opposite of the main principle'
  ];
  let idx = 0;
  while (pool.length < 4) {
    const fb = fallbacks[idx++];
    if (!pool.includes(fb)) pool.push(fb);
  }

  // Rotate positions based on string hash so correct answer isn't always option A
  const shift = correct.length % 4;
  const rotated = pool.map((_, i) => pool[(i + shift) % 4]);
  const correctIndex = rotated.indexOf(correct);

  return { options: rotated, correctIndex };
}

/**
 * Generate a full study guide directly from pasted notes in offline/smart engine mode.
 */
function buildFromPastedNotes(topic, notes) {
  const sentences = parseSentences(notes);
  const keywords = extractKeywords(notes, topic);
  const inferredTitle =
    topic?.trim() ||
    (keywords[0] ? `${keywords[0].charAt(0).toUpperCase() + keywords[0].slice(1)} Study Notes` : 'My Study Notes');

  const leadSentences = sentences.slice(0, 3);
  const remainingSentences = sentences.slice(3);

  const simpleExplanation = [
    leadSentences.length > 0
      ? `In simple terms, ${inferredTitle} centers around these core ideas from your notes: ${leadSentences.join(' ')}`
      : `Your notes on ${inferredTitle} highlight ${keywords.slice(0, 3).join(', ')} as essential ideas to understand.`,
    keywords.length >= 2
      ? `When reviewing ${inferredTitle}, pay special attention to how ${keywords[0]} connects with ${keywords[1]}${
          keywords[2] ? ` and ${keywords[2]}` : ''
        }. Understanding those relationships makes it much easier to recall details during an exam.`
      : `Breaking the material into smaller chunks and testing yourself actively will help lock these ideas into long-term memory.`
  ];

  // Build 3-4 key concepts from notes
  const conceptSources = sentences.slice(0, 4);
  const keyConcepts =
    conceptSources.length > 0
      ? conceptSources.map((sentence, idx) => ({
          title: keywords[idx]
            ? `Key Idea: ${keywords[idx].charAt(0).toUpperCase() + keywords[idx].slice(1)}`
            : `Core Point ${idx + 1}`,
          detail: sentence
        }))
      : [
          {
            title: `Understanding ${inferredTitle}`,
            detail: notes.trim()
          }
        ];

  const examples = [
    {
      title: `Connecting ${keywords[0] || inferredTitle} to Real Life`,
      scenario: `Try explaining "${keywords[0] || inferredTitle}" aloud as if teaching a friend in 30 seconds without looking at your notes—focusing on how ${
        keywords[1] || 'the main cause'
      } leads to the final outcome.`
    },
    {
      title: 'Spot-the-Concept Practice',
      scenario:
        remainingSentences[0] ||
        `Look for real-world news articles, everyday objects, or class problems where ${
          keywords[0] || inferredTitle
        } shows up in action.`
    }
  ];

  const summary =
    sentences.length > 1
      ? `${inferredTitle} boils down to understanding ${keywords.slice(0, 3).join(', ')}. Review each key point above, especially: "${sentences[sentences.length - 1]}"`
      : `Mastering ${inferredTitle} starts with knowing the core meaning of ${keywords.slice(0, 3).join(', ')} and practicing recall with the quiz below.`;

  // Build 5 contextual quiz questions from the notes
  const quiz = [];
  const distractorWords = [
    'Thermal equilibrium',
    'Random fluctuation',
    'Passive diffusion',
    'Static friction',
    'Unrelated noise',
    'Manual override'
  ];

  // Q1: Cloze question from first rich sentence containing a keyword
  const kw0 = keywords[0] || 'concept';
  const sentenceWithKw = sentences.find((s) => s.toLowerCase().includes(kw0.toLowerCase())) || sentences[0] || '';
  if (sentenceWithKw && sentenceWithKw.toLowerCase().includes(kw0.toLowerCase())) {
    const regex = new RegExp(`\\b${kw0.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    const blanked = sentenceWithKw.replace(regex, '________');
    const { options, correctIndex } = buildMcqOptions(kw0, [
      ...keywords.filter((k) => k.toLowerCase() !== kw0.toLowerCase()),
      ...distractorWords
    ]);
    quiz.push({
      id: 'notes-q1',
      question: `Fill in the missing term from your notes: "${blanked}"`,
      options,
      correctIndex,
      explanation: `According to your notes: "${sentenceWithKw}"`
    });
  } else {
    const { options, correctIndex } = buildMcqOptions(kw0, distractorWords);
    quiz.push({
      id: 'notes-q1',
      question: `Which key term is a central focus of your notes on ${inferredTitle}?`,
      options,
      correctIndex,
      explanation: `"${kw0}" is one of the primary concepts highlighted in your study material.`
    });
  }

  // Q2: Which statement is directly supported by the notes?
  const trueFact = sentences[1] || sentences[0] || `${inferredTitle} relies on ${kw0}.`;
  const { options: q2Opts, correctIndex: q2Idx } = buildMcqOptions(trueFact, [
    `${inferredTitle} has no connection to ${kw0} whatsoever.`,
    `Your notes state that ${keywords[1] || 'every concept'} should always be ignored.`,
    `The material concludes that ${inferredTitle} cannot be studied or measured.`
  ]);
  quiz.push({
    id: 'notes-q2',
    question: `Which statement accurately reflects your notes on ${inferredTitle}?`,
    options: q2Opts,
    correctIndex: q2Idx,
    explanation: `Your notes directly state: "${trueFact}"`
  });

  // Q3: Second keyword cloze or concept focus
  const kw1 = keywords[1] || keywords[0] || 'analysis';
  const sentenceWithKw1 =
    sentences.find((s, i) => i > 0 && s.toLowerCase().includes(kw1.toLowerCase())) ||
    sentences[2] ||
    sentences[0] ||
    '';
  if (sentenceWithKw1 && sentenceWithKw1.toLowerCase().includes(kw1.toLowerCase()) && kw1 !== kw0) {
    const regex1 = new RegExp(`\\b${kw1.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    const blanked1 = sentenceWithKw1.replace(regex1, '________');
    const { options, correctIndex } = buildMcqOptions(kw1, [
      ...keywords.filter((k) => k.toLowerCase() !== kw1.toLowerCase()),
      ...distractorWords
    ]);
    quiz.push({
      id: 'notes-q3',
      question: `Complete this key point from your study material: "${blanked1}"`,
      options,
      correctIndex,
      explanation: `The correct term is "${kw1}", matching the point: "${sentenceWithKw1}"`
    });
  } else {
    const { options, correctIndex } = buildMcqOptions(
      `Connecting ${kw0} with ${kw1} to understand the full picture`,
      [
        'Memorizing page numbers without reading definitions',
        'Skipping key terms and focusing only on formatting',
        'Treating every concept as completely unrelated'
      ]
    );
    quiz.push({
      id: 'notes-q3',
      question: `What is the best takeaway when reviewing ${inferredTitle}?`,
      options,
      correctIndex,
      explanation: `Understanding how ${kw0} and ${kw1} work together builds real comprehension instead of rote memorization.`
    });
  }

  // Q4: Key takeaway from later sentence or summary
  const detailFact =
    sentences[2] || sentences[sentences.length - 1] || `${keywords.slice(0, 2).join(' and ')} are core elements of ${inferredTitle}.`;
  const { options: q4Opts, correctIndex: q4Idx } = buildMcqOptions(detailFact, [
    `${inferredTitle} only applies in fictional scenarios with no real-world use.`,
    `None of the terms in the notes relate to ${inferredTitle}.`,
    `The topic proves that ${keywords[0] || 'the main subject'} never changes under any condition.`
  ]);
  quiz.push({
    id: 'notes-q4',
    question: `Based on your pasted notes, which detail is true?`,
    options: q4Opts,
    correctIndex: q4Idx,
    explanation: `This point comes directly from your notes: "${detailFact}"`
  });

  // Q5: Application / Active recall question
  const { options: q5Opts, correctIndex: q5Idx } = buildMcqOptions(
    `Explain ${keywords[0] || inferredTitle} in your own words and link it to ${keywords[1] || 'a real example'}`,
    [
      'Reread the first word repeatedly without checking understanding',
      'Avoid testing yourself until after the exam',
      'Replace all technical keywords with random guesses'
    ]
  );
  quiz.push({
    id: 'notes-q5',
    question: `Which study strategy best reinforces mastery of ${inferredTitle} after reading these notes?`,
    options: q5Opts,
    correctIndex: q5Idx,
    explanation: `Active recall—explaining ${keywords[0] || inferredTitle} in your own words and linking it to real examples—strengthens memory retention.`
  });

  return {
    title: inferredTitle,
    subject: 'Custom Notes',
    keywords,
    simpleExplanation,
    keyConcepts,
    examples,
    summary,
    quiz
  };
}

/**
 * Generate a structured guide for any custom topic when no curated match or API key exists.
 */
function buildFromCustomTopic(rawTopic) {
  const cleanTopic = rawTopic.trim();
  const title = cleanTopic.charAt(0).toUpperCase() + cleanTopic.slice(1);
  const words = cleanTopic.split(/\s+/).filter((w) => w.length > 2);
  const mainKeyword = words[0] || title;

  const keywords = [title, 'core mechanism', 'cause and effect', 'real-world application', 'key terminology'].slice(0, 5);

  return {
    title,
    subject: 'General Study',
    keywords,
    simpleExplanation: [
      `${title} is easier to understand when you break it down into three simple questions: What is it? Why does it happen? And how does it show up in real life? At its heart, ${title} describes a structured pattern or system where specific inputs lead to predictable outcomes.`,
      `Instead of trying to memorize a textbook definition word for word, focus on the core mechanism behind ${title}. Notice the key terminology and trace the cause and effect relationship from start to finish.`
    ],
    keyConcepts: [
      {
        title: `What ${title} Means`,
        detail: `Start by defining ${title} in one plain sentence as if explaining it to a classmate who missed class today.`
      },
      {
        title: 'Core Mechanism (How It Works)',
        detail: `Identify the main drivers, rules, or steps that make ${title} happen and what triggers each step.`
      },
      {
        title: 'Cause and Effect',
        detail: `Ask what changes when a key factor in ${title} increases, decreases, or is removed completely.`
      },
      {
        title: 'Common Mistakes to Avoid',
        detail: `Students often confuse ${mainKeyword} with similar-sounding terms—compare its exact boundaries and prerequisites.`
      }
    ],
    examples: [
      {
        title: `Everyday Analogy for ${title}`,
        scenario: `Connect ${title} to something familiar like cooking a recipe, managing a budget, or riding a bike—mapping each step of ${title} to an everyday action.`
      },
      {
        title: 'Tip: Paste Your Class Notes for Deeper Detail',
        scenario: `Running in Smart Offline Engine mode—if you paste your textbook paragraph or lecture notes about ${title}, AI Study Buddy will extract exact definitions and custom quiz questions from your material.`
      }
    ],
    summary: `To master ${title}, focus on its core mechanism, trace cause and effect, and practice explaining it with a real-world application rather than memorizing isolated terms.`,
    quiz: [
      {
        id: 'custom-q1',
        question: `What is the most effective first step when learning a new concept like "${title}"?`,
        options: [
          'Define its core purpose in plain, everyday language',
          'Memorize the longest textbook paragraph word for word',
          'Skip examples and only read titles',
          'Avoid asking how the pieces connect'
        ],
        correctIndex: 0,
        explanation: `Putting ${title} into plain language forces your brain to grasp the core idea rather than just recognizing words.`
      },
      {
        id: 'custom-q2',
        question: `Why is tracing "cause and effect" important when studying ${title}?`,
        options: [
          'It makes notes take up more space on paper',
          'It helps you predict what happens when conditions change',
          'It eliminates the need to understand key terminology',
          'It only applies to art classes'
        ],
        correctIndex: 1,
        explanation: 'Understanding cause and effect lets you solve unfamiliar exam problems where variables or scenarios change.'
      },
      {
        id: 'custom-q3',
        question: `How do real-world examples help you remember ${title}?`,
        options: [
          'They distract you from the main rule',
          'They link abstract ideas to concrete experiences you already know',
          'They replace the need to learn key terms',
          'They only work for elementary math'
        ],
        correctIndex: 1,
        explanation: 'Concrete real-world applications create stronger memory pathways than abstract definitions alone.'
      },
      {
        id: 'custom-q4',
        question: `What is a common pitfall when studying key terminology in ${title}?`,
        options: [
          'Comparing similar concepts side-by-side',
          'Confusing similar-sounding terms without checking what makes each unique',
          'Using flashcards to test recall',
          'Summarizing notes at the end'
        ],
        correctIndex: 1,
        explanation: 'Distinguishing overlapping terms prevents careless mix-ups on multiple-choice exams.'
      },
      {
        id: 'custom-q5',
        question: `How can you verify you truly understand ${title} before a test?`,
        options: [
          'Highlight every sentence on the page in bright yellow',
          'Explain the core mechanism clearly without looking at your notes',
          'Read the chapter heading three times',
          'Assume familiarity equals mastery'
        ],
        correctIndex: 1,
        explanation: 'Being able to teach or explain a concept cleanly from memory is the gold standard test of understanding.'
      }
    ]
  };
}

/**
 * Call Google Gemini or OpenAI API if configured, returning parsed JSON study guide.
 */
async function generateWithLiveAi({ topic, notes, provider, apiKey }) {
  const prompt = `You are AI Study Buddy, a warm, clear, student-friendly tutor.
Generate a structured study guide and a 5-question multiple-choice quiz based on the student's input.
Keep language simple, engaging, and easy for students to understand—avoid overly dense jargon.

Student Topic: ${topic || 'Not specified (derive title from notes)'}
Student Pasted Notes:
${notes || 'None provided'}

Return ONLY valid JSON matching this exact schema (no markdown fences, no extra commentary):
{
  "title": "Clean concise topic title",
  "subject": "Subject area (e.g., Biology, Physics, History, Computer Science)",
  "keywords": ["4 to 6 important keywords that appear naturally in the explanation"],
  "simpleExplanation": ["Paragraph 1 (friendly overview)", "Paragraph 2 (how it works)"],
  "keyConcepts": [
    { "title": "Concept name", "detail": "Clear 1-2 sentence explanation" }
  ],
  "examples": [
    { "title": "Relatable example title", "scenario": "Clear everyday real-life example" }
  ],
  "summary": "Short 1-2 sentence final takeaway summary",
  "quiz": [
    {
      "id": "q1",
      "question": "Clear question text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanation": "Short friendly explanation of why the answer is right"
    }
  ]
}
Requirements:
- keyConcepts must have 3 to 5 items.
- examples must have 2 to 3 items.
- quiz must have EXACTLY 5 questions, each with EXACTLY 4 options and correctIndex between 0 and 3.`;

  let rawText = '';

  if (provider === 'openai') {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.5,
        response_format: { type: 'json_object' }
      })
    });
    if (!res.ok) {
      throw new Error(`OpenAI API responded with ${res.status}`);
    }
    const data = await res.json();
    rawText = data.choices?.[0]?.message?.content || '';
  } else {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.5,
          responseMimeType: 'application/json'
        }
      })
    });
    if (!res.ok) {
      throw new Error(`Gemini API responded with ${res.status}`);
    }
    const data = await res.json();
    rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  }

  const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  const parsed = JSON.parse(cleaned);

  if (
    !parsed ||
    !Array.isArray(parsed.simpleExplanation) ||
    !Array.isArray(parsed.quiz) ||
    parsed.quiz.length !== 5 ||
    parsed.quiz.some((q) => !Array.isArray(q.options) || q.options.length !== 4)
  ) {
    throw new Error('Live AI response did not match expected study guide format.');
  }

  return parsed;
}

/**
 * Main entry point: generates a complete study guide + 5-question quiz.
 * Automatically uses Live AI if an API key is configured, or falls back cleanly
 * to the built-in Smart Offline Study Engine.
 */
export async function generateStudyGuide({ topic, notes }) {
  const cleanTopic = (topic || '').trim();
  const cleanNotes = (notes || '').trim();
  const sourceType =
    cleanTopic && cleanNotes ? 'Topic & Notes' : cleanNotes ? 'Study Notes' : 'Topic';

  const aiConfig = getAiConfig();

  if (aiConfig.apiKey) {
    try {
      const liveGuide = await generateWithLiveAi({
        topic: cleanTopic,
        notes: cleanNotes,
        provider: aiConfig.provider,
        apiKey: aiConfig.apiKey
      });
      return {
        ...liveGuide,
        sourceType,
        generationMode: 'live-ai',
        providerLabel: aiConfig.provider === 'openai' ? 'OpenAI' : 'Gemini',
        fallbackNotice: null
      };
    } catch (err) {
      // Graceful fallback if API fails or is unreachable
      const fallback = generateOfflineGuide(cleanTopic, cleanNotes);
      return {
        ...fallback,
        sourceType,
        generationMode: 'offline-fallback',
        providerLabel: 'Smart Study Engine',
        fallbackNotice: `Live AI unavailable (${err.message}). Generated using Smart Offline Study Engine instead.`
      };
    }
  }

  // Slight natural delay for loading UX in demo/offline mode
  await new Promise((resolve) => setTimeout(resolve, 950));
  const offlineGuide = generateOfflineGuide(cleanTopic, cleanNotes);

  return {
    ...offlineGuide,
    sourceType,
    generationMode: 'offline-demo',
    providerLabel: 'Smart Study Engine',
    fallbackNotice: null
  };
}

function generateOfflineGuide(cleanTopic, cleanNotes) {
  const curated = findCuratedMatch(cleanTopic, cleanNotes);
  if (curated) {
    // If the student also pasted custom notes alongside a curated topic, append a quick note insight
    if (cleanNotes.length > 40) {
      const noteSentences = parseSentences(cleanNotes);
      const extraKeywords = extractKeywords(cleanNotes, cleanTopic);
      return {
        ...curated,
        keywords: [...new Set([...curated.keywords, ...extraKeywords])].slice(0, 7),
        keyConcepts: noteSentences[0]
          ? [
              ...curated.keyConcepts,
              {
                title: 'From Your Pasted Notes',
                detail: noteSentences[0]
              }
            ]
          : curated.keyConcepts
      };
    }
    return curated;
  }

  if (cleanNotes.length >= 25) {
    return buildFromPastedNotes(cleanTopic, cleanNotes);
  }

  return buildFromCustomTopic(cleanTopic || 'Study Topic');
}
