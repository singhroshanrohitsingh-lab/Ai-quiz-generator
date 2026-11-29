const TOPIC_BANKS = [
  {
    keywords: ['javascript', 'js', 'react', 'frontend', 'web', 'dom', 'node', 'typescript'],
    title: 'JavaScript & Modern Web Development',
    questions: [
      {
        question: 'Which React hook is primarily used to synchronize a component with an external system or side effect after render?',
        options: ['useEffect', 'useMemo', 'useRef', 'useReducer'],
        answerIndex: 0,
        difficulty: 'easy',
        concept: 'React Hooks',
        explanation: 'useEffect runs side effects (such as data fetching, subscriptions, or DOM mutations) after React commits updates to the screen. useMemo caches values, useRef stores mutable references, and useReducer manages complex state transitions.',
      },
      {
        question: 'What does `Promise.allSettled(promises)` resolve with compared to `Promise.all(promises)`?',
        options: [
          'An array of outcome objects for every promise, regardless of fulfillment or rejection',
          'Only the value of the first promise that fulfills',
          'A rejected promise immediately as soon as any input promise fails',
          'Only the values of fulfilled promises while silently omitting rejected ones',
        ],
        answerIndex: 0,
        difficulty: 'medium',
        concept: 'Async JavaScript',
        explanation: 'Promise.allSettled waits for all input promises to finish and returns an array of `{ status: "fulfilled", value }` or `{ status: "rejected", reason }` objects, whereas Promise.all short-circuits on the first rejection.',
      },
      {
        question: 'Why does React require a stable `key` prop when rendering lists of elements?',
        options: [
          'To help React identify which items changed, were added, or were removed across renders',
          'To automatically sort the rendered array alphabetically in the DOM',
          'To encrypt component props before passing them to child components',
          'To prevent CSS styles from leaking between sibling elements',
        ],
        answerIndex: 0,
        difficulty: 'easy',
        concept: 'Reconciliation',
        explanation: 'Keys give elements a stable identity during reconciliation so React can reuse existing DOM nodes and preserve component state rather than recreating elements unnecessarily.',
      },
      {
        question: 'In JavaScript, which statement accurately describes a closure?',
        options: [
          'A function bundled together with references to its lexical surrounding state',
          'A syntax rule that prevents objects from adding new properties',
          'A mechanism that terminates an event listener after it fires once',
          'A special class constructor that cannot be inherited',
        ],
        answerIndex: 0,
        difficulty: 'medium',
        concept: 'Lexical Scope',
        explanation: 'A closure is formed whenever a function retains access to variables from its outer lexical scope even after the outer function has finished executing.',
      },
      {
        question: 'Which HTTP status code indicates that a request succeeded and resulted in a new resource being created?',
        options: ['201 Created', '204 No Content', '304 Not Modified', '202 Accepted'],
        answerIndex: 0,
        difficulty: 'easy',
        concept: 'HTTP Semantics',
        explanation: '201 Created signals that the request has been fulfilled and has resulted in one or more new resources being created. 204 indicates no response body, 202 means accepted for async processing, and 304 relates to caching.',
      },
      {
        question: 'During the JavaScript event loop, which queue is drained completely right after the current call stack empties and before the next macrotask?',
        options: ['The microtask queue', 'The animation frame queue', 'The I/O polling queue', 'The timer callback queue'],
        answerIndex: 0,
        difficulty: 'hard',
        concept: 'Event Loop',
        explanation: 'Microtasks (such as Promise `.then`/`.catch` callbacks and `queueMicrotask`) execute immediately after the active script/macrotask finishes and before the runtime moves on to the next macrotask or render step.',
      },
      {
        question: 'What is the main advantage of event delegation in DOM programming?',
        options: [
          'Attaching a single listener to a parent container reduces memory usage and handles dynamically added children',
          'It bypasses the browser security sandbox for cross-origin iframes',
          'It forces synchronous layout recalculation before every click event',
          'It eliminates the need for event.preventDefault() on form submissions',
        ],
        answerIndex: 0,
        difficulty: 'medium',
        concept: 'DOM Events',
        explanation: 'Because events bubble up through ancestor elements, a single listener on a parent can inspect `event.target` to handle interactions for many current and future child elements.',
      },
    ],
  },
  {
    keywords: ['python', 'django', 'flask', 'fastapi', 'pandas', 'numpy'],
    title: 'Python Programming',
    questions: [
      {
        question: 'Why can using a mutable object like `[]` as a default argument in a Python function cause unexpected bugs?',
        options: [
          'Default argument values are evaluated once at function definition time and shared across calls',
          'Python raises a SyntaxError whenever a list is passed to a function',
          'Lists inside function signatures are automatically converted into immutable tuples',
          'Python garbage-collects default arguments after the first invocation',
        ],
        answerIndex: 0,
        difficulty: 'medium',
        concept: 'Function Defaults',
        explanation: 'Python evaluates default parameter expressions once when `def` runs. Mutating that default object persists across subsequent calls; using `None` and initializing inside the function avoids shared state.',
      },
      {
        question: 'What is the primary difference between a Python list comprehension `[x*2 for x in data]` and a generator expression `(x*2 for x in data)`?',
        options: [
          'A generator expression yields items lazily on demand without allocating the full list in memory',
          'A list comprehension can only iterate over strings, while generators work on integers',
          'A generator expression automatically sorts the output in ascending order',
          'A list comprehension runs on multiple CPU cores in parallel by default',
        ],
        answerIndex: 0,
        difficulty: 'easy',
        concept: 'Iterators & Memory',
        explanation: 'List comprehensions build the entire list eagerly in memory, whereas generator expressions produce an iterator that computes each item lazily as requested.',
      },
      {
        question: 'What role do `__enter__` and `__exit__` play in a Python class?',
        options: [
          'They implement the context manager protocol used by `with` statements',
          'They control operator overloading for `+` and `-`',
          'They serialize and deserialize instances with `pickle`',
          'They register asynchronous coroutines with `asyncio`',
        ],
        answerIndex: 0,
        difficulty: 'medium',
        concept: 'Context Managers',
        explanation: 'Defining `__enter__` and `__exit__` allows an object to manage setup and guaranteed teardown (such as closing files or locks) inside a `with` block.',
      },
      {
        question: 'Which built-in Python data structure guarantees O(1) average-time membership testing (`x in collection`)?',
        options: ['set', 'list', 'tuple', 'deque'],
        answerIndex: 0,
        difficulty: 'easy',
        concept: 'Data Structures',
        explanation: 'Python sets (and dict keys) use hash tables, giving O(1) average-time lookups, whereas lists, tuples, and deques require O(n) linear scans.',
      },
      {
        question: 'In Python, what does the `@functools.wraps(func)` decorator do when writing custom decorators?',
        options: [
          'Copies metadata like `__name__` and `__doc__` from the original function to the wrapper',
          'Caches return values using an LRU cache automatically',
          'Converts a synchronous function into an async coroutine',
          'Enforces runtime type checking on function arguments',
        ],
        answerIndex: 0,
        difficulty: 'hard',
        concept: 'Decorators',
        explanation: 'Without `@wraps`, a decorator replaces the original function metadata with the inner wrapper metadata; `@wraps` preserves `__name__`, `__doc__`, `__annotations__`, and `__wrapped__`.',
      },
    ],
  },
  {
    keywords: ['algorithm', 'data structure', 'dsa', 'tree', 'graph', 'sorting', 'big o', 'complexity'],
    title: 'Data Structures & Algorithms',
    questions: [
      {
        question: 'What is the worst-case time complexity of searching for an element in a balanced binary search tree (such as an AVL or Red-Black tree) with n nodes?',
        options: ['O(log n)', 'O(1)', 'O(n)', 'O(n log n)'],
        answerIndex: 0,
        difficulty: 'easy',
        concept: 'Balanced Trees',
        explanation: 'Self-balancing binary search trees maintain height O(log n), ensuring search, insertion, and deletion each run in O(log n) worst-case time.',
      },
      {
        question: 'Which graph traversal algorithm guarantees finding the shortest path (fewest edges) in an unweighted graph?',
        options: ['Breadth-First Search (BFS)', 'Depth-First Search (DFS)', 'Kruskal’s Algorithm', 'Topological Sort'],
        answerIndex: 0,
        difficulty: 'easy',
        concept: 'Graph Traversal',
        explanation: 'BFS explores vertices in increasing order of edge distance from the source, so the first time it reaches a node is guaranteed to be via a minimum-edge path.',
      },
      {
        question: 'Why does standard Dijkstra’s algorithm fail when a graph contains negative edge weights?',
        options: [
          'It assumes that once a vertex is popped with the minimum tentative distance, no later path can improve it',
          'It cannot represent directed edges in an adjacency list',
          'Priority queues cannot store negative integers',
          'It enters an infinite loop even in acyclic graphs without visited tracking',
        ],
        answerIndex: 0,
        difficulty: 'medium',
        concept: 'Shortest Paths',
        explanation: 'Dijkstra’s greedy choice relies on path lengths never decreasing as edges are added. A negative edge later in the graph could make a previously finalized distance suboptimal; Bellman-Ford handles negative weights instead.',
      },
      {
        question: 'Which data structure is most efficient for repeatedly extracting the minimum element while inserting new prioritized items?',
        options: ['Binary Min-Heap', 'Sorted Singly Linked List', 'Hash Table', 'Stack'],
        answerIndex: 0,
        difficulty: 'easy',
        concept: 'Priority Queues',
        explanation: 'A binary min-heap supports O(1) peek-min, O(log n) extract-min, and O(log n) insertion, making it ideal for priority queues.',
      },
      {
        question: 'When applying Dynamic Programming, which two properties must a problem exhibit?',
        options: [
          'Optimal substructure and overlapping subproblems',
          'Greedy choice property and bipartite structure',
          'Constant branching factor and sorted input',
          'Cycle freedom and uniform edge weights',
        ],
        answerIndex: 0,
        difficulty: 'medium',
        concept: 'Dynamic Programming',
        explanation: 'Dynamic programming is applicable when an optimal solution can be built from optimal solutions to subproblems (optimal substructure) and the same subproblems recur repeatedly (overlapping subproblems).',
      },
    ],
  },
  {
    keywords: ['machine learning', 'ai', 'neural', 'deep learning', 'llm', 'transformer', 'nlp', 'data science'],
    title: 'Machine Learning & AI',
    questions: [
      {
        question: 'What is the primary purpose of the self-attention mechanism in a Transformer architecture?',
        options: [
          'To allow each token to weigh and aggregate context from all other tokens in the sequence dynamically',
          'To compress continuous pixel arrays into JPEG images',
          'To replace gradient descent during backpropagation',
          'To guarantee that training loss reaches exactly zero in one epoch',
        ],
        answerIndex: 0,
        difficulty: 'medium',
        concept: 'Transformers',
        explanation: 'Self-attention computes Query-Key-Value interactions across positions so each token representation can selectively attend to relevant tokens anywhere in the context window.',
      },
      {
        question: 'If a model achieves 99% accuracy on the training set but only 62% accuracy on the validation set, what is most likely occurring?',
        options: ['Overfitting', 'Underfitting', 'Data leakage into the test labels', 'Vanishing gradients'],
        answerIndex: 0,
        difficulty: 'easy',
        concept: 'Generalization',
        explanation: 'A large gap between very high training accuracy and poor validation accuracy is the classic signature of overfitting: the model memorized training noise rather than learning generalizable patterns.',
      },
      {
        question: 'Why should feature scaling (such as standardization) be fit only on the training split and then applied to validation/test splits?',
        options: [
          'Fitting on the entire dataset leaks validation/test distribution statistics into training',
          'Standardizing test data changes the ground-truth class labels',
          'Validation splits cannot be represented with floating-point numbers',
          'Gradient clipping fails if the test set has zero mean',
        ],
        answerIndex: 0,
        difficulty: 'medium',
        concept: 'Data Leakage',
        explanation: 'Computing mean and variance across test or validation data leaks information about unseen samples into preprocessing, leading to overly optimistic evaluation metrics.',
      },
      {
        question: 'In binary classification with heavily imbalanced classes (e.g., 1% positive cases), why is raw accuracy often misleading?',
        options: [
          'A trivial classifier predicting only the majority class achieves 99% accuracy while missing every positive case',
          'Accuracy cannot be computed when class counts differ',
          'Precision and recall are always equal on imbalanced datasets',
          'Cross-entropy loss becomes undefined when positive labels are rare',
        ],
        answerIndex: 0,
        difficulty: 'easy',
        concept: 'Evaluation Metrics',
        explanation: 'With 99% negative samples, predicting negative every time yields 99% accuracy despite 0% recall on the minority class. Metrics like PR-AUC, F1, precision, and recall are far more informative.',
      },
      {
        question: 'What problem do residual (skip) connections primarily help mitigate in very deep neural networks?',
        options: [
          'Degradation and vanishing gradients during backpropagation',
          'Lack of labeled training examples',
          'Tokenization mismatches in byte-pair encoding',
          'High inference latency caused by batch normalization',
        ],
        answerIndex: 0,
        difficulty: 'hard',
        concept: 'Deep Architectures',
        explanation: 'Skip connections (`y = F(x) + x`) create direct gradient highways through layers, preventing gradients from shrinking exponentially and making deeper networks much easier to optimize.',
      },
    ],
  },
  {
    keywords: ['biology', 'cell', 'dna', 'genetics', 'photosynthesis', 'mitosis', 'evolution', 'anatomy'],
    title: 'Biology & Life Sciences',
    questions: [
      {
        question: 'Which organelle is responsible for generating most of the cell’s ATP through oxidative phosphorylation?',
        options: ['Mitochondrion', 'Golgi apparatus', 'Lysosome', 'Smooth endoplasmic reticulum'],
        answerIndex: 0,
        difficulty: 'easy',
        concept: 'Cell Biology',
        explanation: 'Mitochondria house the citric acid cycle and electron transport chain, producing the majority of ATP in aerobic eukaryotic cells.',
      },
      {
        question: 'During DNA replication, why is the lagging strand synthesized discontinuously in Okazaki fragments?',
        options: [
          'DNA polymerase can only add nucleotides in the 5′ to 3′ direction',
          'RNA primase cannot bind to template strands rich in adenine',
          'Helicase only unwinds one side of the replication fork at a time',
          'The lagging strand lacks phosphodiester bonds until mitosis',
        ],
        answerIndex: 0,
        difficulty: 'medium',
        concept: 'Molecular Genetics',
        explanation: 'Because the two DNA strands are antiparallel and DNA polymerase synthesizes strictly 5′→3′, the strand oriented opposite to fork movement must be built in short backward segments called Okazaki fragments.',
      },
      {
        question: 'What is the primary output of the light-dependent reactions of photosynthesis that powers the Calvin cycle?',
        options: ['ATP and NADPH', 'Glucose and oxygen', 'Pyruvate and NADH', 'Carbon dioxide and water'],
        answerIndex: 0,
        difficulty: 'medium',
        concept: 'Photosynthesis',
        explanation: 'Light reactions in the thylakoid membranes split water (releasing O₂) and generate chemical energy carriers ATP and NADPH, which then drive carbon fixation in the Calvin cycle.',
      },
      {
        question: 'How does meiosis differ fundamentally from mitosis in sexually reproducing organisms?',
        options: [
          'Meiosis produces four genetically distinct haploid cells, whereas mitosis produces two genetically identical diploid cells',
          'Meiosis occurs exclusively in somatic skin cells for tissue repair',
          'Mitosis includes crossing over between homologous chromosomes',
          'Meiosis skips DNA replication entirely before division',
        ],
        answerIndex: 0,
        difficulty: 'easy',
        concept: 'Cell Division',
        explanation: 'Meiosis involves two sequential divisions after one round of replication (with crossing over in prophase I), halving chromosome count to form gametes.',
      },
    ],
  },
  {
    keywords: ['history', 'world war', 'renaissance', 'revolution', 'ancient', 'empire', 'cold war'],
    title: 'World History',
    questions: [
      {
        question: 'Which invention by Johannes Gutenberg around 1440 dramatically accelerated the spread of Renaissance ideas and literacy across Europe?',
        options: [
          'Movable-type printing press',
          'Magnetic mariner’s compass',
          'Bessemer steel converter',
          'Steam-powered rotary loom',
        ],
        answerIndex: 0,
        difficulty: 'easy',
        concept: 'Renaissance',
        explanation: 'Gutenberg’s movable-type printing press lowered the cost and time of reproducing books, fueling the Renaissance, Scientific Revolution, and Reformation.',
      },
      {
        question: 'What was a major long-term consequence of the Treaty of Westphalia (1648)?',
        options: [
          'It established the principle of state sovereignty and non-interference in domestic affairs in Europe',
          'It united all European kingdoms under a single parliamentary monarchy',
          'It initiated the transatlantic industrial rail network',
          'It ended the Cold War between NATO and the Warsaw Pact',
        ],
        answerIndex: 0,
        difficulty: 'medium',
        concept: 'Early Modern Europe',
        explanation: 'Ending the Thirty Years’ War, the Peace of Westphalia laid the foundation for the modern international system of sovereign nation-states with territorial integrity.',
      },
      {
        question: 'Why did the Industrial Revolution begin first in Great Britain during the late 18th century?',
        options: [
          'A combination of accessible coal/iron reserves, agricultural surpluses, capital markets, and maritime trade networks',
          'Britain banned all manual crafts by royal decree in 1750',
          'Britain had the largest continental landmass and population in Eurasia',
          'Electricity grids were already installed in major British ports',
        ],
        answerIndex: 0,
        difficulty: 'medium',
        concept: 'Industrialization',
        explanation: 'Britain combined abundant near-surface coal, growing agricultural productivity, strong property/patent institutions, financial capital, and global trade access.',
      },
    ],
  },
];

const FALLBACK_CONCEPTS = [
  'Core Terminology',
  'Foundational Principle',
  'Mechanism & Process',
  'Practical Application',
  'Critical Distinction',
  'Cause & Effect',
];

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function splitSentences(text) {
  return text
    .replace(/\r\n/g, '\n')
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.replace(/^[-*•\d.)\s]+/, '').trim())
    .filter((s) => s.length >= 30 && s.length <= 280);
}

function extractCandidateTerms(notes) {
  const terms = new Set();

  // Capitalized phrases, acronyms, or technical words
  const capMatches = notes.match(/\b[A-Z][a-zA-Z0-9-]{2,}(?:\s+[A-Z][a-zA-Z0-9-]{2,}){0,2}\b/g) || [];
  for (const m of capMatches) {
    if (!['The', 'This', 'That', 'These', 'Those', 'When', 'Where', 'Which', 'However', 'Therefore'].includes(m)) {
      terms.add(m.trim());
    }
  }

  // Bolded markdown terms or colon-prefixed terms
  const defMatches = notes.matchAll(/(?:^|\n)\s*(?:[-*•]\s*)?(?:\*\*([^*]{3,45})\*\*|([A-Za-z0-9\s-]{3,40}))\s*:\s+/g);
  for (const match of defMatches) {
    const term = (match[1] || match[2] || '').trim();
    if (term.length >= 3) terms.add(term);
  }

  // Meaningful lowercase keywords (>= 6 chars) as backup
  const words = notes.match(/\b[a-zA-Z]{6,18}\b/g) || [];
  for (const w of words) {
    if (terms.size >= 40) break;
    terms.add(w);
  }

  return Array.from(terms);
}

function pickDistractors(correctTerm, termPool, count = 3) {
  const normalized = correctTerm.toLowerCase();
  const candidates = shuffleArray(
    termPool.filter(
      (t) =>
        t.toLowerCase() !== normalized &&
        !t.toLowerCase().includes(normalized) &&
        !normalized.includes(t.toLowerCase()) &&
        t.length >= 3
    )
  );

  const selected = candidates.slice(0, count);
  const genericBackups = [
    'Secondary Buffer',
    'Passive Equilibrium',
    'Static Allocation',
    'Linear Feedback',
    'Implicit Override',
    'Recursive Index',
  ];

  for (const backup of genericBackups) {
    if (selected.length >= count) break;
    if (backup.toLowerCase() !== normalized && !selected.includes(backup)) {
      selected.push(backup);
    }
  }

  return selected;
}

function buildQuestionFromSentence(sentence, termPool, idx, difficulty) {
  // 1. Check for "Term: definition" or "Term - definition"
  const colonMatch = sentence.match(/^([A-Za-z0-9\s/()-]{3,45}):\s+(.{18,})$/);
  if (colonMatch) {
    const term = colonMatch[1].trim();
    const def = colonMatch[2].trim().replace(/\.$/, '');
    const distractors = pickDistractors(term, termPool, 3);
    const options = shuffleArray([term, ...distractors]);
    return {
      id: `demo-${idx + 1}`,
      question: `Based on your notes, which concept matches this description: "${def}"?`,
      options,
      answerIndex: options.indexOf(term),
      difficulty,
      concept: 'Notes Concept',
      explanation: `Your notes directly define "${term}" as: ${def}.`,
    };
  }

  // 2. Check for "X is/are/refers to Y"
  const defVerbMatch = sentence.match(
    /^([A-Za-z0-9\s/()-]{3,42}?)\s+(?:is|are|refers to|means|represents)\s+(.{18,})$/i
  );
  if (defVerbMatch) {
    const subject = defVerbMatch[1].trim();
    const predicate = defVerbMatch[2].trim().replace(/\.$/, '');
    const distractors = pickDistractors(subject, termPool, 3);
    const options = shuffleArray([subject, ...distractors]);
    return {
      id: `demo-${idx + 1}`,
      question: `According to the uploaded notes, what ${sentence.match(/\bare\b/i) ? 'are' : 'is'} "${predicate}"?`,
      options,
      answerIndex: options.indexOf(subject),
      difficulty,
      concept: 'Key Definition',
      explanation: `From your notes: "${sentence}"`,
    };
  }

  // 3. Cloze deletion on a salient term found in the sentence
  const matchingTerms = termPool.filter((t) => {
    const escaped = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}\\b`).test(sentence) && t.length >= 4;
  });

  const targetTerm =
    matchingTerms.sort((a, b) => b.length - a.length)[0] ||
    sentence
      .split(/\s+/)
      .filter((w) => /^[a-zA-Z]{6,}$/.test(w))
      .sort((a, b) => b.length - a.length)[0];

  if (!targetTerm) return null;

  const escaped = targetTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const clozePrompt = sentence.replace(new RegExp(`\\b${escaped}\\b`), '________');
  if (clozePrompt === sentence) return null;

  const distractors = pickDistractors(targetTerm, termPool, 3);
  const options = shuffleArray([targetTerm, ...distractors]);

  return {
    id: `demo-${idx + 1}`,
    question: `Fill in the blank based on your notes:\n"${clozePrompt}"`,
    options,
    answerIndex: options.indexOf(targetTerm),
    difficulty,
    concept: 'Notes Recall',
    explanation: `The original statement in your notes reads: "${sentence}"`,
  };
}

function generateFromNotesDemo(notes, topic, numQuestions, difficulty) {
  const sentences = splitSentences(notes);
  const termPool = extractCandidateTerms(notes);
  const difficulties = difficulty === 'mixed' ? ['easy', 'medium', 'hard'] : [difficulty];

  const questions = [];
  const shuffledSentences = shuffleArray(sentences);

  for (const sentence of shuffledSentences) {
    if (questions.length >= numQuestions) break;
    const diff = difficulties[questions.length % difficulties.length];
    const q = buildQuestionFromSentence(sentence, termPool, questions.length, diff);
    if (q) {
      questions.push(q);
    }
  }

  // Pad with comprehension questions if the notes were very short
  if (questions.length === 0) {
    const snippet = notes.trim().slice(0, 140);
    questions.push({
      id: 'demo-1',
      question: `Which topic or summary best reflects the provided notes ("${snippet}${notes.length > 140 ? '...' : ''}")?`,
      options: [
        topic ? `Key concepts in ${topic}` : 'Core concepts summarized in the uploaded notes',
        'Unrelated historical census records',
        'Hardware driver kernel compilation logs',
        'Quarterly maritime shipping tariffs',
      ],
      answerIndex: 0,
      difficulty: 'easy',
      concept: 'Reading Comprehension',
      explanation:
        'Your notes were very brief for automatic offline extraction. Add a bit more text or connect a Gemini/OpenAI API key for deeper conceptual questions.',
    });
  }

  return {
    title: topic ? `${topic} (Notes Quiz — Demo Mode)` : 'Uploaded Notes Quiz (Demo Mode)',
    summary: `Generated ${questions.length} study question${questions.length === 1 ? '' : 's'} directly from your notes using built-in offline extraction. Connect Gemini or OpenAI for deeper conceptual synthesis.`,
    questions,
  };
}

function generateTopicDemo(topic, numQuestions, difficulty) {
  const cleanTopic = (topic || 'General Knowledge').trim();
  const lower = cleanTopic.toLowerCase();
  const matchedBank = TOPIC_BANKS.find((bank) => bank.keywords.some((kw) => lower.includes(kw)));

  if (matchedBank) {
    const filtered =
      difficulty === 'mixed'
        ? matchedBank.questions
        : matchedBank.questions.filter((q) => q.difficulty === difficulty);
    const pool = filtered.length >= Math.min(3, numQuestions) ? filtered : matchedBank.questions;
    const picked = shuffleArray(pool).slice(0, numQuestions).map((q, idx) => ({
      ...q,
      id: `demo-topic-${idx + 1}`,
    }));

    return {
      title: `${matchedBank.title} (Demo Mode)`,
      summary: `Showing ${picked.length} curated questions matching "${cleanTopic}". Add a Gemini or OpenAI API key in AI Settings to generate unlimited tailored questions on any subtopic.`,
      questions: picked,
    };
  }

  // Structured study-method questions tailored to the custom topic when offline
  const difficulties = difficulty === 'mixed' ? ['easy', 'medium', 'hard'] : [difficulty];
  const templates = [
    {
      question: `When breaking down "${cleanTopic}" into foundational principles, what is the most reliable way to verify conceptual mastery rather than rote memorization?`,
      options: [
        'Explaining how core mechanisms interact and predicting outcomes on novel examples',
        'Re-reading highlighted definitions without testing recall',
        'Memorizing terminology lists out of context',
        'Skipping edge cases and focusing only on introductory summaries',
      ],
      answerIndex: 0,
      explanation: `Demo Mode preview for "${cleanTopic}": active recall and transfer to novel scenarios test true understanding. Connect a Gemini or OpenAI API key in Settings to generate domain-specific MCQs about "${cleanTopic}".`,
    },
    {
      question: `Notice: You are currently running in Offline Demo Mode for "${cleanTopic}". Which step enables full AI-generated, domain-specific questions and explanations?`,
      options: [
        'Selecting Gemini or OpenAI in AI Settings and providing an API key (or uploading study notes)',
        'Refreshing the browser tab repeatedly',
        'Changing the question difficulty to Hard only',
        'Exporting an empty quiz to JSON',
      ],
      answerIndex: 0,
      explanation: `Offline Demo Mode includes built-in question banks for popular STEM/history topics and extracts MCQs from uploaded notes. For arbitrary custom topics like "${cleanTopic}", connect Gemini or OpenAI in the AI Settings panel.`,
    },
    {
      question: `Which study workflow pairs best with an AI Quiz Generator when learning "${cleanTopic}"?`,
      options: [
        'Upload your lecture notes or outline, generate mixed-difficulty MCQs, and review explanations for missed items',
        'Take a quiz once without reading any explanations',
        'Avoid testing yourself until the night before an exam',
        'Generate only trivial questions to maintain a 100% score',
      ],
      answerIndex: 0,
      explanation: `Uploading your own notes on "${cleanTopic}" lets even Offline Demo Mode build cloze and definition questions directly from your material, while Gemini/OpenAI can synthesize scenario-based questions.`,
    },
  ];

  const questions = Array.from({ length: Math.min(numQuestions, templates.length) }, (_, idx) => ({
    id: `demo-custom-${idx + 1}`,
    ...templates[idx],
    difficulty: difficulties[idx % difficulties.length],
    concept: FALLBACK_CONCEPTS[idx % FALLBACK_CONCEPTS.length],
  }));

  return {
    title: `${cleanTopic} (Demo Preview)`,
    summary: `Offline Demo Mode does not have a built-in bank for "${cleanTopic}". Paste or upload notes on "${cleanTopic}" or enter a Gemini/OpenAI API key for full AI generation.`,
    questions,
  };
}

function generateDemoQuiz({ topic, notes, numQuestions = 5, difficulty = 'mixed' }) {
  if (notes && notes.trim().length > 0) {
    return generateFromNotesDemo(notes, topic, numQuestions, difficulty);
  }
  return generateTopicDemo(topic, numQuestions, difficulty);
}

module.exports = {
  generateDemoQuiz,
};
