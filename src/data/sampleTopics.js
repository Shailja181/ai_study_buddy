export const QUICK_TOPICS = [
  { label: 'Photosynthesis', subject: 'Biology' },
  { label: "Newton's Laws of Motion", subject: 'Physics' },
  { label: 'Machine Learning', subject: 'Computer Science' },
  { label: 'Supply and Demand', subject: 'Economics' },
  { label: 'DNA Replication', subject: 'Biology' },
  { label: 'Derivatives in Calculus', subject: 'Mathematics' },
];

export const CURATED_TOPICS = [
  {
    id: 'photosynthesis',
    aliases: ['photosynthesis', 'chloroplast', 'chlorophyll', 'plant energy', 'light reaction', 'calvin cycle'],
    title: 'Photosynthesis',
    subject: 'Biology',
    keywords: ['chlorophyll', 'chloroplasts', 'sunlight', 'glucose', 'oxygen', 'Calvin cycle'],
    simpleExplanation: [
      'Photosynthesis is the natural process plants, algae, and some bacteria use to make their own food using sunlight. Think of a leaf as a tiny solar-powered kitchen: it takes in water from the roots and carbon dioxide from the air, then uses sunlight to cook them into glucose (sugar) for energy.',
      'Inside plant cells are special structures called chloroplasts, which contain a green pigment named chlorophyll. Chlorophyll absorbs red and blue light from the sun and reflects green light—which is why most plants look green. As a bonus for humans and animals, photosynthesis releases oxygen back into the air.'
    ],
    keyConcepts: [
      {
        title: 'The Basic Equation',
        detail: 'Carbon dioxide + Water + Sunlight → Glucose + Oxygen. Plants store energy in glucose molecules for growth and survival.'
      },
      {
        title: 'Role of Chloroplasts & Chlorophyll',
        detail: 'Chloroplasts are the cell organelles where photosynthesis happens, and chlorophyll is the pigment that captures solar energy.'
      },
      {
        title: 'Light-Dependent Reactions',
        detail: 'Occur in the thylakoid membranes. Sunlight splits water molecules, releasing oxygen and creating energy carriers (ATP and NADPH).'
      },
      {
        title: 'The Calvin Cycle (Light-Independent)',
        detail: 'Occurs in the stroma of the chloroplast. Uses ATP and NADPH to turn carbon dioxide from the air into usable glucose.'
      }
    ],
    examples: [
      {
        title: 'Solar Panels on a Roof',
        scenario: 'Just like solar panels capture sunlight and convert it into electricity for a home, chlorophyll captures sunlight and converts it into chemical energy for the plant.'
      },
      {
        title: 'Why Houseplants Lean Toward Windows',
        scenario: 'When you place a potted plant near a sunny window, its leaves angle toward the light so its chloroplasts can absorb as much sunlight as possible to produce glucose.'
      }
    ],
    summary:
      'Photosynthesis converts sunlight, water, and carbon dioxide into glucose for the plant and oxygen for the atmosphere, happening inside chloroplasts with the help of chlorophyll.',
    quiz: [
      {
        id: 'photo-q1',
        question: 'Which pigment gives plants their green color and absorbs sunlight for photosynthesis?',
        options: ['Hemoglobin', 'Chlorophyll', 'Melanin', 'Keratin'],
        correctIndex: 1,
        explanation: 'Chlorophyll is the green pigment inside chloroplasts that absorbs sunlight to power photosynthesis.'
      },
      {
        id: 'photo-q2',
        question: 'What are the two main inputs (besides sunlight) that plants need for photosynthesis?',
        options: [
          'Oxygen and glucose',
          'Nitrogen and salt',
          'Water and carbon dioxide',
          'Glucose and nitrogen'
        ],
        correctIndex: 2,
        explanation: 'Plants absorb water through their roots and carbon dioxide through tiny leaf pores called stomata.'
      },
      {
        id: 'photo-q3',
        question: 'Which organelle inside plant cells acts as the site of photosynthesis?',
        options: ['Mitochondria', 'Nucleus', 'Ribosome', 'Chloroplast'],
        correctIndex: 3,
        explanation: 'Chloroplasts are specialized organelles found in plant cells and algae where both stages of photosynthesis take place.'
      },
      {
        id: 'photo-q4',
        question: 'What gas is released as a byproduct during the light-dependent reactions?',
        options: ['Oxygen', 'Carbon monoxide', 'Methane', 'Argon'],
        correctIndex: 0,
        explanation: 'When sunlight splits water molecules during the light-dependent reactions, oxygen gas is released into the air.'
      },
      {
        id: 'photo-q5',
        question: 'What happens during the Calvin cycle?',
        options: [
          'Roots absorb minerals from soil',
          'Carbon dioxide is converted into glucose using ATP and NADPH',
          'Water evaporates from the leaves',
          'Chlorophyll breaks down in winter'
        ],
        correctIndex: 1,
        explanation: 'The Calvin cycle uses chemical energy (ATP and NADPH) made earlier to turn carbon dioxide into sugar (glucose).'
      }
    ]
  },
  {
    id: 'newtons-laws',
    aliases: ['newton', 'newtons laws', "newton's laws", 'laws of motion', 'inertia', 'f=ma', 'force and motion'],
    title: "Newton's Laws of Motion",
    subject: 'Physics',
    keywords: ['inertia', 'force', 'mass', 'acceleration', 'action-reaction', 'net force'],
    simpleExplanation: [
      "Isaac Newton's Three Laws of Motion explain how and why objects move—or stay still—in everyday life. Whether you are kicking a soccer ball, riding a skateboard, or sitting in a braking car, these three rules are always at work.",
      'Together, the laws connect force (a push or pull), mass (how much stuff an object has), and acceleration (how fast its velocity changes). Once you spot them in real life, physics becomes much easier to picture.'
    ],
    keyConcepts: [
      {
        title: 'First Law — Law of Inertia',
        detail: 'An object at rest stays at rest, and an object in motion stays in motion at constant velocity, unless acted on by an unbalanced net force.'
      },
      {
        title: 'Second Law — F = m × a',
        detail: 'Force equals mass times acceleration. Heavier objects need more force to accelerate at the same rate as lighter objects.'
      },
      {
        title: 'Third Law — Action and Reaction',
        detail: 'For every action force, there is an equal and opposite reaction force acting on the two interacting objects.'
      },
      {
        title: 'Balanced vs. Unbalanced Forces',
        detail: 'When forces cancel out (net force = 0), motion does not change. Acceleration only happens when forces are unbalanced.'
      }
    ],
    examples: [
      {
        title: 'Seatbelts in a Stopping Car (1st Law)',
        scenario: 'When a car stops suddenly, your body wants to keep moving forward due to inertia. The seatbelt provides the external force that safely stops you.'
      },
      {
        title: 'Pushing an Empty vs. Full Shopping Cart (2nd Law)',
        scenario: 'With the same push, an empty cart speeds up quickly, while a cart loaded with groceries has more mass and accelerates much more slowly.'
      },
      {
        title: 'Jumping Off a Skateboard (3rd Law)',
        scenario: 'When your foot pushes backward on a skateboard (action), the skateboard pushes you forward while rolling backward (reaction).'
      }
    ],
    summary:
      "Newton's three laws show that objects resist changes in motion (inertia), accelerate in proportion to net force divided by mass (F = ma), and always exert equal and opposite forces in pairs.",
    quiz: [
      {
        id: 'newton-q1',
        question: "What property describes an object's resistance to a change in its motion?",
        options: ['Gravity', 'Inertia', 'Friction', 'Momentum'],
        correctIndex: 1,
        explanation: "Inertia is the tendency of an object to keep doing what it's already doing, as described in Newton's First Law."
      },
      {
        id: 'newton-q2',
        question: 'According to Newton’s Second Law (F = m × a), if you double the mass while keeping force constant, what happens to acceleration?',
        options: [
          'It doubles',
          'It stays the same',
          'It is cut in half',
          'It becomes zero'
        ],
        correctIndex: 2,
        explanation: 'Since a = F / m, doubling the mass (m) with the same force (F) cuts the acceleration in half.'
      },
      {
        id: 'newton-q3',
        question: 'A rocket blasts exhaust gases downward and shoots upward. Which law best explains this?',
        options: [
          'First Law of Motion',
          'Second Law of Motion',
          'Third Law of Motion',
          'Law of Conservation of Charge'
        ],
        correctIndex: 2,
        explanation: "Newton's Third Law states that pushing exhaust downward creates an equal and opposite upward reaction force on the rocket."
      },
      {
        id: 'newton-q4',
        question: 'If all forces acting on a sliding hockey puck are completely balanced, what will the puck do?',
        options: [
          'Immediately stop moving',
          'Continue moving at a constant speed in a straight line',
          'Speed up steadily',
          'Curve to the left'
        ],
        correctIndex: 1,
        explanation: 'With zero net force (balanced forces), acceleration is zero, so a moving object maintains constant speed and direction.'
      },
      {
        id: 'newton-q5',
        question: 'How much net force is needed to accelerate a 4 kg object at 3 m/s²?',
        options: ['1.33 N', '7 N', '12 N', '24 N'],
        correctIndex: 2,
        explanation: 'Using F = m × a: 4 kg × 3 m/s² = 12 Newtons (N).'
      }
    ]
  },
  {
    id: 'machine-learning',
    aliases: ['machine learning', 'ml', 'supervised learning', 'neural network', 'ai training', 'overfitting'],
    title: 'Machine Learning',
    subject: 'Computer Science',
    keywords: ['training data', 'features', 'supervised learning', 'unsupervised learning', 'overfitting', 'model'],
    simpleExplanation: [
      'Machine Learning (ML) is a branch of artificial intelligence where computers learn patterns from examples instead of following rigid step-by-step rules written by a programmer. Rather than telling a computer "if an email has these 5 words, mark it spam," you show it thousands of spam and normal emails so it learns the difference itself.',
      'During training, an algorithm adjusts internal parameters to reduce prediction errors on training data. Once trained, the model can make predictions or decisions on brand-new, unseen data.'
    ],
    keyConcepts: [
      {
        title: 'Supervised Learning',
        detail: 'The model learns from labeled examples (input + correct answer), such as predicting house prices or classifying spam emails.'
      },
      {
        title: 'Unsupervised Learning',
        detail: 'The model finds hidden patterns or groups in unlabeled data, such as grouping shoppers with similar buying habits.'
      },
      {
        title: 'Features & Labels',
        detail: 'Features are the input clues (like square footage and bedrooms), while the label is the answer the model tries to predict (like home price).'
      },
      {
        title: 'Overfitting vs. Generalization',
        detail: 'Overfitting happens when a model memorizes training data—even noise—so well that it performs poorly on real-world test data.'
      }
    ],
    examples: [
      {
        title: 'Streaming Recommendations',
        scenario: 'When Netflix or Spotify recommends a movie or song, an ML model compares your listening/watching history with patterns from millions of other users.'
      },
      {
        title: 'Studying with Practice Tests (Overfitting Analogy)',
        scenario: 'Memorizing exact answers to one practice quiz without understanding the concepts is like overfitting—you ace that quiz, but struggle when the real exam asks new questions.'
      }
    ],
    summary:
      'Machine learning enables computers to learn patterns from training data to make accurate predictions on new data, balancing pattern recognition against overfitting.',
    quiz: [
      {
        id: 'ml-q1',
        question: 'How does machine learning differ from traditional programming?',
        options: [
          'It requires no data at all',
          'Computers learn patterns from data rather than following only explicit hard-coded rules',
          'It only runs on smartphones',
          'It never makes prediction errors'
        ],
        correctIndex: 1,
        explanation: 'Traditional programming uses explicit human-written rules, whereas machine learning learns decision patterns directly from training examples.'
      },
      {
        id: 'ml-q2',
        question: 'Which type of learning uses labeled examples with known answers?',
        options: [
          'Supervised learning',
          'Unsupervised learning',
          'Random guessing',
          'Hardware compilation'
        ],
        correctIndex: 0,
        explanation: 'Supervised learning trains on input features paired with known output labels.'
      },
      {
        id: 'ml-q3',
        question: 'What does "overfitting" mean in machine learning?',
        options: [
          'The dataset is too large to store',
          'The model memorizes training data too closely and performs poorly on new data',
          'The computer CPU overheats',
          'The model has zero parameters'
        ],
        correctIndex: 1,
        explanation: 'An overfitted model memorizes quirks and noise in the training set instead of learning general rules that work on unseen test data.'
      },
      {
        id: 'ml-q4',
        question: 'In predicting exam scores from "hours studied" and "attendance rate", what are hours studied and attendance rate called?',
        options: ['Labels', 'Clusters', 'Features', 'Hyperlinks'],
        correctIndex: 2,
        explanation: 'Features are the measurable input variables used by a model to predict an outcome (the label).'
      },
      {
        id: 'ml-q5',
        question: 'Grouping customers into segments without any pre-existing category labels is an example of:',
        options: [
          'Unsupervised learning',
          'Binary search',
          'Syntax highlighting',
          'Regression labeling'
        ],
        correctIndex: 0,
        explanation: 'Unsupervised learning discovers natural clusters or structure in unlabeled datasets.'
      }
    ]
  },
  {
    id: 'supply-and-demand',
    aliases: ['supply and demand', 'supply demand', 'economics', 'equilibrium', 'market price', 'shortage', 'surplus'],
    title: 'Supply and Demand',
    subject: 'Economics',
    keywords: ['supply', 'demand', 'equilibrium', 'shortage', 'surplus', 'price'],
    simpleExplanation: [
      'Supply and demand is the core idea that explains how prices are set in a market. Demand is how much of a product buyers want and can afford at different prices, while supply is how much sellers are willing to produce and sell.',
      'Usually, when prices go up, buyers want less (demand falls) and sellers want to make more (supply rises). Where the buyers’ willingness to pay meets the sellers’ willingness to sell, the market reaches equilibrium.'
    ],
    keyConcepts: [
      {
        title: 'Law of Demand',
        detail: 'When price increases, quantity demanded usually decreases—and when price drops, quantity demanded increases (all else equal).'
      },
      {
        title: 'Law of Supply',
        detail: 'Higher prices give producers an incentive to supply more goods, while lower prices reduce the quantity supplied.'
      },
      {
        title: 'Market Equilibrium',
        detail: 'The balance point where quantity supplied equals quantity demanded, leaving neither a shortage nor a surplus.'
      },
      {
        title: 'Shortage vs. Surplus',
        detail: 'A shortage happens when price is too low (demand > supply). A surplus happens when price is too high (supply > demand).'
      }
    ],
    examples: [
      {
        title: 'Concert Ticket Prices',
        scenario: 'When a popular artist announces one show in a small arena, supply is fixed while demand is huge—causing ticket prices to soar.'
      },
      {
        title: 'End-of-Season Winter Coats',
        scenario: 'In spring, demand for heavy coats drops. Stores have a surplus of coats, so they offer discounts to encourage buyers to purchase them.'
      }
    ],
    summary:
      'Prices naturally adjust based on how much consumers want a product (demand) versus how much is available (supply), settling at equilibrium where both sides match.',
    quiz: [
      {
        id: 'sd-q1',
        question: 'According to the Law of Demand, what typically happens when the price of a snack increases significantly?',
        options: [
          'Quantity demanded increases',
          'Quantity demanded decreases',
          'Supply drops to zero',
          'Money loses value'
        ],
        correctIndex: 1,
        explanation: 'When price rises, fewer people are willing or able to buy the item, so quantity demanded decreases.'
      },
      {
        id: 'sd-q2',
        question: 'What is market equilibrium?',
        options: [
          'When the government bans all sales',
          'When supply is twice as big as demand',
          'When quantity supplied equals quantity demanded',
          'When every store sells items for free'
        ],
        correctIndex: 2,
        explanation: 'Equilibrium occurs at the price where the amount producers want to sell matches the amount consumers want to buy.'
      },
      {
        id: 'sd-q3',
        question: 'If a new gaming console is priced low and sells out immediately with long waitlists, the market is experiencing a:',
        options: ['Surplus', 'Shortage', 'Monopoly', 'Deflation'],
        correctIndex: 1,
        explanation: 'A shortage occurs whenever quantity demanded exceeds quantity supplied at the current price.'
      },
      {
        id: 'sd-q4',
        question: 'Why do farmers often grow more strawberries when strawberry prices rise?',
        options: [
          'Law of Supply — higher prices motivate producers to supply more',
          'Law of Demand — consumers eat less',
          'Equilibrium disappears permanently',
          'Strawberries grow faster in expensive markets'
        ],
        correctIndex: 0,
        explanation: 'Higher prices make production more profitable, motivating suppliers to increase quantity supplied.'
      },
      {
        id: 'sd-q5',
        question: 'If a bakery bakes 200 loaves of bread at $10 each, but customers only buy 80 loaves, what exists?',
        options: ['A shortage of 120 loaves', 'Market equilibrium', 'A surplus of 120 loaves', 'Zero supply'],
        correctIndex: 2,
        explanation: 'Supply (200) exceeds demand (80) by 120 loaves, creating a surplus.'
      }
    ]
  },
  {
    id: 'dna-replication',
    aliases: ['dna replication', 'dna', 'helicase', 'polymerase', 'base pairing', 'double helix'],
    title: 'DNA Replication',
    subject: 'Biology',
    keywords: ['double helix', 'helicase', 'DNA polymerase', 'semi-conservative', 'base pairing', 'nucleotides'],
    simpleExplanation: [
      'Before a cell can divide into two new cells, it must make an exact copy of its instruction manual—its DNA. This copying process is called DNA replication.',
      'DNA is shaped like a twisted ladder (a double helix). During replication, an enzyme unzips the ladder down the middle, and another enzyme builds a matching new side for each original strand so both new DNA molecules are identical.'
    ],
    keyConcepts: [
      {
        title: 'Complementary Base Pairing',
        detail: 'DNA bases always pair up predictably: Adenine (A) pairs with Thymine (T), and Cytosine (C) pairs with Guanine (G).'
      },
      {
        title: 'DNA Helicase (The Zipper)',
        detail: 'Helicase unwinds and unzips the double helix by breaking the hydrogen bonds holding the two strands together.'
      },
      {
        title: 'DNA Polymerase (The Builder)',
        detail: 'DNA polymerase reads each template strand and adds matching nucleotides to build the new complementary strand.'
      },
      {
        title: 'Semi-Conservative Model',
        detail: 'Each resulting DNA molecule contains one old (original) strand and one brand-new strand—preserving accuracy.'
      }
    ],
    examples: [
      {
        title: 'Opening a Zipper to Make Two Templates',
        scenario: 'Imagine unzipping a jacket down the middle and attaching a brand-new matching half to each side—you end up with two complete, identical jackets.'
      },
      {
        title: 'Healing a Scraped Knee',
        scenario: 'Every time your skin cells divide to heal a scrape, DNA replication ensures each new skin cell receives the exact same genetic instructions.'
      }
    ],
    summary:
      'DNA replication unzips the double helix with helicase and uses DNA polymerase plus complementary base pairing (A-T, C-G) to create two identical, semi-conservative DNA copies.',
    quiz: [
      {
        id: 'dna-q1',
        question: 'Which enzyme is responsible for unzipping the DNA double helix?',
        options: ['Amylase', 'Helicase', 'Insulin', 'Lipase'],
        correctIndex: 1,
        explanation: 'DNA helicase breaks hydrogen bonds between base pairs to separate the two DNA strands.'
      },
      {
        id: 'dna-q2',
        question: 'If one template strand reads A-T-G-C, what will the newly built complementary strand read?',
        options: ['A-T-G-C', 'T-A-C-G', 'C-G-A-T', 'G-C-T-A'],
        correctIndex: 1,
        explanation: 'Using complementary base pairing (A pairs with T, C pairs with G), A-T-G-C pairs with T-A-C-G.'
      },
      {
        id: 'dna-q3',
        question: 'Why is DNA replication described as "semi-conservative"?',
        options: [
          'Only half the DNA is ever copied',
          'Each new DNA molecule has one original strand and one new strand',
          'It only happens in plant cells',
          'Both strands are completely destroyed afterward'
        ],
        correctIndex: 1,
        explanation: 'Each daughter DNA double helix conserves one original template strand paired with one newly synthesized strand.'
      },
      {
        id: 'dna-q4',
        question: 'Which enzyme adds new nucleotides to form the new DNA strand?',
        options: ['DNA polymerase', 'Catalase', 'Pepsin', 'Lactase'],
        correctIndex: 0,
        explanation: 'DNA polymerase matches and links free nucleotides onto the growing DNA strand and proofreads for errors.'
      },
      {
        id: 'dna-q5',
        question: 'When does DNA replication need to happen in a cell’s life?',
        options: [
          'Only after a cell dies',
          'Before the cell divides so each new cell gets a complete genome',
          'Only while sleeping',
          'During protein digestion'
        ],
        correctIndex: 1,
        explanation: 'A cell replicates its DNA prior to mitosis or meiosis so both daughter cells receive complete genetic instructions.'
      }
    ]
  },
  {
    id: 'calculus-derivatives',
    aliases: ['derivative', 'derivatives', 'calculus', 'rate of change', 'tangent', 'power rule', 'differentiation'],
    title: 'Derivatives in Calculus',
    subject: 'Mathematics',
    keywords: ['rate of change', 'slope', 'tangent line', 'limit', 'power rule', 'instantaneous'],
    simpleExplanation: [
      'A derivative measures how fast something is changing at one exact moment. While average speed tells you how fast a car traveled over an entire 2-hour trip, the derivative tells you what the speedometer says right now at this second.',
      'Visually on a graph, the derivative of a curve at a point is simply the slope of the tangent line that barely touches the curve at that point. Positive derivatives mean the graph is going up; negative derivatives mean it is going down.'
    ],
    keyConcepts: [
      {
        title: 'Instantaneous Rate of Change',
        detail: 'Unlike average slope between two far-apart points, the derivative uses a limit to shrink the gap to zero and find the exact slope at one point.'
      },
      {
        title: 'The Power Rule',
        detail: 'For xⁿ, multiply by the exponent and reduce the exponent by 1: d/dx(xⁿ) = n·xⁿ⁻¹. For example, the derivative of x³ is 3x².'
      },
      {
        title: 'Derivative of a Constant is Zero',
        detail: 'A flat horizontal line (like y = 7) never changes, so its slope and derivative are always 0.'
      },
      {
        title: 'Finding Peaks and Valleys',
        detail: 'At the very top of a hill or bottom of a valley on a smooth curve, the tangent line is flat—meaning the derivative equals 0.'
      }
    ],
    examples: [
      {
        title: 'A Car’s Speedometer vs. Trip Average',
        scenario: 'Driving 60 miles in 1 hour gives an average speed of 60 mph. A derivative is your speedometer reading 42 mph at the exact instant you pass a red light.'
      },
      {
        title: 'Tracking Business Profit',
        scenario: 'If a company plots profit over time, a positive derivative means profits are currently growing, while a derivative of 0 can signal a peak profit point.'
      }
    ],
    summary:
      'Derivatives calculate the instantaneous rate of change (or tangent slope) of a function at any point, using rules like the Power Rule to solve motion and optimization problems.',
    quiz: [
      {
        id: 'calc-q1',
        question: 'Geometrically, what does the derivative of a function at a point represent?',
        options: [
          'The total area under the curve',
          'The slope of the tangent line at that point',
          'The y-intercept of the graph',
          'The highest possible y-value'
        ],
        correctIndex: 1,
        explanation: 'The derivative at x = a gives the exact slope of the line tangent to the curve at that point.'
      },
      {
        id: 'calc-q2',
        question: 'Using the Power Rule, what is the derivative of f(x) = x⁴?',
        options: ['4x³', 'x³', '4x⁴', '3x⁴'],
        correctIndex: 0,
        explanation: 'Bring the exponent 4 down in front and subtract 1 from the exponent: 4 · x^(4-1) = 4x³.'
      },
      {
        id: 'calc-q3',
        question: 'What is the derivative of the constant function f(x) = 15?',
        options: ['15', '1', '0', '15x'],
        correctIndex: 2,
        explanation: 'A constant never changes, so its rate of change (and horizontal slope) is always 0.'
      },
      {
        id: 'calc-q4',
        question: 'If position is a function of time, what physical quantity is its derivative?',
        options: ['Mass', 'Instantaneous velocity', 'Distance squared', 'Temperature'],
        correctIndex: 1,
        explanation: 'Velocity is the rate of change of position with respect to time—the derivative of position.'
      },
      {
        id: 'calc-q5',
        question: 'At the top of a smooth curved hill, what is true about the derivative?',
        options: [
          'It is undefined',
          'It equals 0',
          'It equals infinity',
          'It is always negative'
        ],
        correctIndex: 1,
        explanation: 'At a smooth maximum or minimum, the tangent line is completely horizontal, so its slope (derivative) is 0.'
      }
    ]
  }
];
