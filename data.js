const LEARNING_PATHS = [
  {
    id: "foundations",
    title: "AI Foundations",
    description: "Understanding the basics of Artificial Intelligence",
    icon: "brain",
    color: "#6C63FF",
    requiredLevel: 0,
    lessons: [
      {
        id: "what-is-ai",
        title: "What is Artificial Intelligence?",
        xp: 100,
        content: `
          <h2>What is Artificial Intelligence?</h2>
          <p>Artificial Intelligence (AI) is the field of computer science dedicated to creating systems that can perform tasks that typically require human intelligence. These tasks include learning, reasoning, problem-solving, perception, and language understanding.</p>

          <h3>Key Concepts</h3>
          <ul>
            <li><strong>Intelligence:</strong> The ability to acquire and apply knowledge and skills.</li>
            <li><strong>Artificial:</strong> Made by humans, not occurring naturally.</li>
            <li><strong>Algorithm:</strong> A set of step-by-step instructions that a computer follows to solve a problem.</li>
          </ul>

          <h3>AI in Everyday Life</h3>
          <p>You interact with AI every day, often without realizing it:</p>
          <ul>
            <li><strong>Voice Assistants</strong> (Siri, Alexa) use natural language processing</li>
            <li><strong>Recommendation Systems</strong> (Netflix, Spotify) predict what you'll enjoy</li>
            <li><strong>Navigation Apps</strong> (Google Maps) optimize routes in real-time</li>
            <li><strong>Email Filters</strong> automatically sort spam from legitimate messages</li>
          </ul>

          <h3>The Turing Test</h3>
          <p>In 1950, Alan Turing proposed a test for machine intelligence: if a human evaluator cannot reliably distinguish between a machine and a human based on their responses, the machine is said to exhibit intelligent behavior. This remains a foundational concept in AI philosophy.</p>
        `,
        quiz: [
          {
            question: "What is the primary goal of Artificial Intelligence?",
            options: [
              "To replace all human workers",
              "To create systems that perform tasks requiring human intelligence",
              "To build robots that look like humans",
              "To make computers faster"
            ],
            correct: 1,
            explanation: "AI aims to create systems capable of performing tasks that typically require human intelligence, such as learning, reasoning, and problem-solving."
          },
          {
            question: "Who proposed the famous test for machine intelligence in 1950?",
            options: ["Albert Einstein", "Alan Turing", "John McCarthy", "Ada Lovelace"],
            correct: 1,
            explanation: "Alan Turing proposed the Turing Test in 1950, which evaluates a machine's ability to exhibit intelligent behavior indistinguishable from a human."
          },
          {
            question: "Which of these is an example of AI in everyday life?",
            options: [
              "A basic calculator",
              "A light switch",
              "A spam email filter",
              "A printed book"
            ],
            correct: 2,
            explanation: "Spam filters use machine learning to classify emails, making them a common example of AI in daily life."
          }
        ]
      },
      {
        id: "history-of-ai",
        title: "The History of AI",
        xp: 100,
        content: `
          <h2>The History of AI</h2>
          <p>AI has a rich history spanning over 70 years, filled with breakthroughs, setbacks, and renewed optimism.</p>

          <h3>The Birth of AI (1950s)</h3>
          <ul>
            <li><strong>1950:</strong> Alan Turing publishes "Computing Machinery and Intelligence"</li>
            <li><strong>1956:</strong> The Dartmouth Conference coins the term "Artificial Intelligence" - John McCarthy, Marvin Minsky, and others formally establish AI as a field</li>
            <li><strong>1958:</strong> Frank Rosenblatt creates the Perceptron, an early neural network</li>
          </ul>

          <h3>Early Optimism & AI Winters</h3>
          <p>The 1960s-70s saw great optimism, with researchers predicting human-level AI within 20 years. When these predictions failed to materialize, funding dried up in periods known as <strong>"AI Winters"</strong> (1974-1980 and 1987-1993).</p>

          <h3>Expert Systems Era (1980s)</h3>
          <p>Rule-based "expert systems" became popular in business. These used hand-coded if-then rules to mimic human expertise in narrow domains.</p>

          <h3>The Deep Learning Revolution (2010s-Present)</h3>
          <ul>
            <li><strong>2012:</strong> AlexNet wins ImageNet, sparking the deep learning revolution</li>
            <li><strong>2016:</strong> DeepMind's AlphaGo defeats world Go champion Lee Sedol</li>
            <li><strong>2017:</strong> Google introduces the Transformer architecture</li>
            <li><strong>2022-2024:</strong> Large Language Models (ChatGPT, Claude) bring AI to the mainstream</li>
          </ul>
        `,
        quiz: [
          {
            question: "When was the term 'Artificial Intelligence' first coined?",
            options: ["1943", "1950", "1956", "1969"],
            correct: 2,
            explanation: "The term was coined at the Dartmouth Conference in 1956, organized by John McCarthy and others."
          },
          {
            question: "What are 'AI Winters'?",
            options: [
              "Periods when AI was used for weather prediction",
              "Periods of reduced funding and interest in AI",
              "A type of AI algorithm",
              "Conferences held in winter"
            ],
            correct: 1,
            explanation: "AI Winters were periods where hype exceeded results, leading to reduced funding and interest in AI research."
          },
          {
            question: "What event in 2012 sparked the deep learning revolution?",
            options: [
              "The invention of the internet",
              "AlphaGo beating a Go champion",
              "AlexNet winning the ImageNet competition",
              "The release of ChatGPT"
            ],
            correct: 2,
            explanation: "AlexNet's decisive victory in the ImageNet image classification competition demonstrated the power of deep neural networks."
          }
        ]
      },
      {
        id: "types-of-ai",
        title: "Types of AI",
        xp: 120,
        content: `
          <h2>Types of AI</h2>
          <p>AI can be categorized in several ways. Understanding these categories helps clarify what AI can and cannot do today.</p>

          <h3>By Capability</h3>
          <ul>
            <li><strong>Narrow AI (ANI):</strong> Designed for a specific task. All current AI is narrow AI. Examples: chess engines, image classifiers, language translators.</li>
            <li><strong>General AI (AGI):</strong> Hypothetical AI that can understand and learn any intellectual task a human can. Does not yet exist.</li>
            <li><strong>Super AI (ASI):</strong> Hypothetical AI that surpasses human intelligence in all areas. A theoretical concept.</li>
          </ul>

          <h3>By Approach</h3>
          <ul>
            <li><strong>Symbolic AI:</strong> Uses explicit rules and logic (if-then statements). Dominant in early AI.</li>
            <li><strong>Machine Learning:</strong> Systems learn patterns from data rather than following explicit rules.</li>
            <li><strong>Hybrid AI:</strong> Combines symbolic reasoning with machine learning approaches.</li>
          </ul>

          <h3>By Functionality</h3>
          <ul>
            <li><strong>Reactive Machines:</strong> Respond to inputs with no memory (e.g., Deep Blue)</li>
            <li><strong>Limited Memory:</strong> Can use past data for decisions (e.g., self-driving cars)</li>
            <li><strong>Theory of Mind:</strong> Could understand emotions and beliefs (future AI)</li>
            <li><strong>Self-Aware:</strong> Would have consciousness (purely theoretical)</li>
          </ul>
        `,
        quiz: [
          {
            question: "What type of AI exists today?",
            options: [
              "Artificial General Intelligence",
              "Artificial Super Intelligence",
              "Artificial Narrow Intelligence",
              "Self-Aware AI"
            ],
            correct: 2,
            explanation: "All current AI systems are Narrow AI (ANI), designed for specific tasks rather than general intelligence."
          },
          {
            question: "What is AGI?",
            options: [
              "AI that is very good at one task",
              "AI that can learn any intellectual task a human can",
              "AI used in agriculture",
              "AI that runs on advanced GPUs"
            ],
            correct: 1,
            explanation: "Artificial General Intelligence (AGI) refers to hypothetical AI that could understand and learn any intellectual task that a human can."
          },
          {
            question: "Which AI approach learns patterns from data rather than following explicit rules?",
            options: [
              "Symbolic AI",
              "Rule-based systems",
              "Machine Learning",
              "Expert systems"
            ],
            correct: 2,
            explanation: "Machine Learning systems learn patterns from data, unlike symbolic AI which relies on hand-coded rules."
          }
        ]
      }
    ]
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    description: "How machines learn from data",
    icon: "chart",
    color: "#FF6584",
    requiredLevel: 2,
    lessons: [
      {
        id: "what-is-ml",
        title: "What is Machine Learning?",
        xp: 120,
        content: `
          <h2>What is Machine Learning?</h2>
          <p>Machine Learning (ML) is a subset of AI where systems learn from data to improve their performance on a task without being explicitly programmed. Instead of writing rules, you provide examples and let the algorithm find patterns.</p>

          <h3>The Core Idea</h3>
          <p>Traditional programming: <strong>Rules + Data = Output</strong></p>
          <p>Machine Learning: <strong>Data + Output = Rules (Model)</strong></p>
          <p>You give the computer examples of inputs and desired outputs, and it learns the rules to map between them.</p>

          <h3>Key Terminology</h3>
          <ul>
            <li><strong>Model:</strong> The learned representation that makes predictions</li>
            <li><strong>Training:</strong> The process of learning from data</li>
            <li><strong>Features:</strong> Input variables used to make predictions</li>
            <li><strong>Labels:</strong> The correct answers used during training</li>
            <li><strong>Dataset:</strong> A collection of examples used for training and testing</li>
            <li><strong>Overfitting:</strong> When a model memorizes training data but fails on new data</li>
            <li><strong>Underfitting:</strong> When a model is too simple to capture patterns</li>
          </ul>

          <h3>A Simple Example</h3>
          <p>Imagine predicting house prices. Your <strong>features</strong> might be square footage, number of bedrooms, and location. Your <strong>label</strong> is the price. You train a model on thousands of examples, and it learns the relationship between features and prices.</p>
        `,
        quiz: [
          {
            question: "How does Machine Learning differ from traditional programming?",
            options: [
              "ML is faster",
              "ML learns rules from data instead of being explicitly programmed",
              "ML doesn't use computers",
              "ML only works with images"
            ],
            correct: 1,
            explanation: "In ML, instead of writing explicit rules, you provide data and let the algorithm discover patterns and rules on its own."
          },
          {
            question: "What is 'overfitting' in Machine Learning?",
            options: [
              "When a model is too slow",
              "When a model memorizes training data but fails on new data",
              "When a model uses too much memory",
              "When a model is too accurate"
            ],
            correct: 1,
            explanation: "Overfitting occurs when a model learns the training data too well, including noise, and cannot generalize to new, unseen data."
          },
          {
            question: "In the house price example, what are the 'features'?",
            options: [
              "The house prices",
              "The ML algorithm",
              "Square footage, bedrooms, location",
              "The training process"
            ],
            correct: 2,
            explanation: "Features are the input variables (square footage, bedrooms, location) used by the model to make predictions."
          }
        ]
      },
      {
        id: "supervised-unsupervised",
        title: "Supervised vs Unsupervised Learning",
        xp: 130,
        content: `
          <h2>Supervised vs Unsupervised Learning</h2>
          <p>The two main paradigms of machine learning differ in how they use data during training.</p>

          <h3>Supervised Learning</h3>
          <p>The model learns from <strong>labeled data</strong> - examples where the correct answer is provided.</p>
          <ul>
            <li><strong>Classification:</strong> Predicting a category (spam/not spam, cat/dog)</li>
            <li><strong>Regression:</strong> Predicting a continuous value (price, temperature)</li>
          </ul>
          <p>Common algorithms: Linear Regression, Decision Trees, Random Forests, Support Vector Machines, Neural Networks.</p>

          <h3>Unsupervised Learning</h3>
          <p>The model finds patterns in <strong>unlabeled data</strong> - no correct answers provided.</p>
          <ul>
            <li><strong>Clustering:</strong> Grouping similar items (customer segments, document topics)</li>
            <li><strong>Dimensionality Reduction:</strong> Simplifying data while preserving important information</li>
            <li><strong>Anomaly Detection:</strong> Finding unusual patterns (fraud detection)</li>
          </ul>
          <p>Common algorithms: K-Means, DBSCAN, PCA, Autoencoders.</p>

          <h3>Reinforcement Learning</h3>
          <p>A third paradigm where an <strong>agent</strong> learns by interacting with an environment, receiving rewards or penalties for its actions. Used in robotics, game playing (AlphaGo), and autonomous vehicles.</p>
        `,
        quiz: [
          {
            question: "What is the key difference between supervised and unsupervised learning?",
            options: [
              "Supervised learning is faster",
              "Supervised uses labeled data, unsupervised uses unlabeled data",
              "Unsupervised learning is more accurate",
              "Supervised learning doesn't use algorithms"
            ],
            correct: 1,
            explanation: "Supervised learning uses labeled data (with correct answers), while unsupervised learning finds patterns in unlabeled data."
          },
          {
            question: "Predicting whether an email is spam or not is an example of:",
            options: [
              "Regression",
              "Clustering",
              "Classification",
              "Dimensionality reduction"
            ],
            correct: 2,
            explanation: "Classification predicts categories (spam vs. not spam), making it a supervised learning task."
          },
          {
            question: "How does reinforcement learning work?",
            options: [
              "By memorizing all possible answers",
              "By learning from labeled examples",
              "By grouping similar data points",
              "By receiving rewards or penalties for actions in an environment"
            ],
            correct: 3,
            explanation: "In reinforcement learning, an agent learns by trial and error, receiving rewards for good actions and penalties for bad ones."
          }
        ]
      },
      {
        id: "neural-networks-intro",
        title: "Introduction to Neural Networks",
        xp: 150,
        content: `
          <h2>Introduction to Neural Networks</h2>
          <p>Neural networks are computing systems loosely inspired by biological brains. They're the foundation of modern AI breakthroughs.</p>

          <h3>How They Work</h3>
          <p>A neural network consists of layers of interconnected <strong>neurons</strong> (also called nodes):</p>
          <ul>
            <li><strong>Input Layer:</strong> Receives the raw data (pixels, words, numbers)</li>
            <li><strong>Hidden Layers:</strong> Process and transform the data, finding increasingly abstract patterns</li>
            <li><strong>Output Layer:</strong> Produces the final prediction or result</li>
          </ul>

          <h3>Key Components</h3>
          <ul>
            <li><strong>Weights:</strong> Numbers that determine the strength of connections between neurons. Learning = adjusting weights.</li>
            <li><strong>Bias:</strong> An additional parameter that shifts the output of a neuron</li>
            <li><strong>Activation Function:</strong> Decides whether a neuron should "fire" (ReLU, Sigmoid, Softmax)</li>
            <li><strong>Loss Function:</strong> Measures how wrong the predictions are</li>
            <li><strong>Backpropagation:</strong> The algorithm that adjusts weights to reduce errors</li>
          </ul>

          <h3>Training a Neural Network</h3>
          <ol>
            <li><strong>Forward Pass:</strong> Data flows through the network to produce a prediction</li>
            <li><strong>Calculate Loss:</strong> Compare prediction to the correct answer</li>
            <li><strong>Backward Pass:</strong> Calculate how to adjust each weight to reduce error</li>
            <li><strong>Update Weights:</strong> Apply adjustments (gradient descent)</li>
            <li>Repeat thousands of times until the model performs well</li>
          </ol>
        `,
        quiz: [
          {
            question: "What are the three types of layers in a basic neural network?",
            options: [
              "Start, Middle, End",
              "Input, Hidden, Output",
              "Data, Processing, Result",
              "First, Second, Third"
            ],
            correct: 1,
            explanation: "Neural networks have Input layers (receive data), Hidden layers (process data), and Output layers (produce predictions)."
          },
          {
            question: "What does 'learning' mean in a neural network?",
            options: [
              "Adding more neurons",
              "Adjusting the weights of connections",
              "Making the network bigger",
              "Adding more training data"
            ],
            correct: 1,
            explanation: "Learning in neural networks means adjusting the weights (connection strengths) to minimize prediction errors."
          },
          {
            question: "What is backpropagation?",
            options: [
              "Running the network backwards",
              "Removing neurons from the network",
              "The algorithm that adjusts weights to reduce errors",
              "A type of neural network architecture"
            ],
            correct: 2,
            explanation: "Backpropagation calculates how each weight contributed to the error, then adjusts weights to reduce it."
          }
        ]
      }
    ]
  },
  {
    id: "deep-learning",
    title: "Deep Learning",
    description: "Advanced neural networks and architectures",
    icon: "layers",
    color: "#00C9A7",
    requiredLevel: 3,
    lessons: [
      {
        id: "deep-neural-networks",
        title: "Deep Neural Networks",
        xp: 150,
        content: `
          <h2>Deep Neural Networks</h2>
          <p>Deep learning uses neural networks with <strong>many hidden layers</strong> (hence "deep"). This depth allows them to learn hierarchical representations of data.</p>

          <h3>Why Depth Matters</h3>
          <p>Each layer learns increasingly abstract features:</p>
          <ul>
            <li><strong>Layer 1:</strong> Edges and simple shapes (in images) or individual words (in text)</li>
            <li><strong>Layer 2:</strong> Combinations of edges forming textures or phrases</li>
            <li><strong>Layer 3:</strong> Object parts or sentence structures</li>
            <li><strong>Deeper Layers:</strong> Complete objects, concepts, and meanings</li>
          </ul>

          <h3>What Enabled Deep Learning</h3>
          <ul>
            <li><strong>Big Data:</strong> The internet generated massive datasets for training</li>
            <li><strong>GPU Computing:</strong> Graphics cards dramatically sped up matrix operations</li>
            <li><strong>Better Algorithms:</strong> Improved activation functions (ReLU), optimization (Adam), regularization (Dropout)</li>
            <li><strong>Transfer Learning:</strong> Pre-trained models can be fine-tuned for specific tasks</li>
          </ul>

          <h3>Common Challenges</h3>
          <ul>
            <li><strong>Vanishing Gradients:</strong> Signals weaken as they pass through many layers</li>
            <li><strong>Computational Cost:</strong> Training requires significant hardware resources</li>
            <li><strong>Data Hunger:</strong> Deep models typically need large amounts of data</li>
            <li><strong>Interpretability:</strong> Hard to understand why a model makes specific decisions</li>
          </ul>
        `,
        quiz: [
          {
            question: "What makes a neural network 'deep'?",
            options: [
              "It uses a lot of data",
              "It has many hidden layers",
              "It runs on powerful computers",
              "It can solve complex problems"
            ],
            correct: 1,
            explanation: "A 'deep' neural network has many hidden layers, allowing it to learn hierarchical representations."
          },
          {
            question: "Which of these enabled the deep learning revolution?",
            options: [
              "Smaller datasets",
              "Slower computers",
              "GPU computing and big data",
              "Simpler algorithms"
            ],
            correct: 2,
            explanation: "GPU computing power and the availability of massive datasets were key enablers of deep learning."
          },
          {
            question: "What is the 'vanishing gradient' problem?",
            options: [
              "GPUs overheating during training",
              "Signals weakening as they pass through many layers",
              "Running out of training data",
              "The model becoming too large to store"
            ],
            correct: 1,
            explanation: "Vanishing gradients occur when error signals diminish as they propagate backward through many layers, making early layers hard to train."
          }
        ]
      },
      {
        id: "cnns",
        title: "Convolutional Neural Networks (CNNs)",
        xp: 160,
        content: `
          <h2>Convolutional Neural Networks (CNNs)</h2>
          <p>CNNs are specialized neural networks designed for processing grid-like data, especially <strong>images</strong>. They're behind facial recognition, medical imaging, self-driving cars, and more.</p>

          <h3>Key Operations</h3>
          <ul>
            <li><strong>Convolution:</strong> A filter (kernel) slides across the image, detecting features like edges, textures, and shapes. Each filter learns to detect a specific pattern.</li>
            <li><strong>Pooling:</strong> Reduces the spatial dimensions (e.g., max pooling takes the maximum value in each region), making the network more efficient and translation-invariant.</li>
            <li><strong>Fully Connected Layers:</strong> At the end of the network, these layers combine all detected features to make the final classification.</li>
          </ul>

          <h3>How CNNs See Images</h3>
          <p>Early layers detect simple features (edges, corners). Middle layers combine these into more complex patterns (eyes, wheels). Deep layers recognize whole objects (faces, cars).</p>

          <h3>Famous CNN Architectures</h3>
          <ul>
            <li><strong>LeNet (1998):</strong> Pioneered digit recognition</li>
            <li><strong>AlexNet (2012):</strong> Won ImageNet, started the deep learning revolution</li>
            <li><strong>VGGNet (2014):</strong> Showed that deeper networks perform better</li>
            <li><strong>ResNet (2015):</strong> Introduced skip connections, enabling very deep networks (152+ layers)</li>
          </ul>
        `,
        quiz: [
          {
            question: "What type of data are CNNs primarily designed for?",
            options: [
              "Text data",
              "Audio data",
              "Image/grid-like data",
              "Time series data"
            ],
            correct: 2,
            explanation: "CNNs are specifically designed for processing grid-like data, especially images."
          },
          {
            question: "What does a convolutional filter (kernel) do?",
            options: [
              "Compresses the image file size",
              "Slides across the image detecting features like edges and textures",
              "Converts images to text",
              "Removes noise from images"
            ],
            correct: 1,
            explanation: "Convolutional filters slide across images, detecting specific patterns like edges, textures, and shapes."
          },
          {
            question: "What innovation did ResNet introduce?",
            options: [
              "Color image processing",
              "Real-time object detection",
              "Skip connections enabling very deep networks",
              "Image generation"
            ],
            correct: 2,
            explanation: "ResNet introduced skip (residual) connections that allow gradients to flow through very deep networks (152+ layers)."
          }
        ]
      },
      {
        id: "transformers",
        title: "Transformers & Attention",
        xp: 180,
        content: `
          <h2>Transformers & the Attention Mechanism</h2>
          <p>The Transformer architecture, introduced in the 2017 paper "Attention Is All You Need," revolutionized AI and is the foundation of modern language models.</p>

          <h3>The Problem with Previous Approaches</h3>
          <p>Recurrent Neural Networks (RNNs) processed sequences word-by-word, creating bottlenecks:</p>
          <ul>
            <li>Slow training (sequential, not parallelizable)</li>
            <li>Difficulty with long-range dependencies (forgetting early words in long sentences)</li>
          </ul>

          <h3>The Attention Mechanism</h3>
          <p>Attention allows the model to look at <strong>all parts of the input simultaneously</strong> and decide which parts are most relevant for each output.</p>
          <p>Think of reading a sentence: when you encounter the word "it" you mentally look back to find what "it" refers to. Attention does this automatically.</p>

          <h3>Self-Attention (Queries, Keys, Values)</h3>
          <ul>
            <li><strong>Query:</strong> "What am I looking for?"</li>
            <li><strong>Key:</strong> "What do I contain?"</li>
            <li><strong>Value:</strong> "What information do I provide?"</li>
          </ul>
          <p>Each word creates all three, then attention scores determine how much each word attends to every other word.</p>

          <h3>Impact of Transformers</h3>
          <ul>
            <li><strong>BERT (2018):</strong> Bidirectional understanding of text (Google Search)</li>
            <li><strong>GPT Series (2018-2024):</strong> Generative text models (ChatGPT)</li>
            <li><strong>Vision Transformers (2020):</strong> Applied transformers to images</li>
            <li><strong>Claude, Gemini, Llama:</strong> Modern LLMs all based on transformers</li>
          </ul>
        `,
        quiz: [
          {
            question: "What was the key paper that introduced the Transformer architecture?",
            options: [
              "Deep Learning",
              "ImageNet Classification",
              "Attention Is All You Need",
              "Playing Atari with Deep Reinforcement Learning"
            ],
            correct: 2,
            explanation: "The 2017 paper 'Attention Is All You Need' by Vaswani et al. introduced the Transformer architecture."
          },
          {
            question: "What problem did Transformers solve compared to RNNs?",
            options: [
              "Image recognition",
              "Sequential processing bottlenecks and long-range dependencies",
              "Audio processing",
              "Database management"
            ],
            correct: 1,
            explanation: "Transformers process all tokens in parallel (not sequentially) and handle long-range dependencies better than RNNs."
          },
          {
            question: "In self-attention, what are the three components?",
            options: [
              "Input, Hidden, Output",
              "Encoder, Decoder, Attention",
              "Query, Key, Value",
              "Weight, Bias, Activation"
            ],
            correct: 2,
            explanation: "Self-attention uses Queries (what am I looking for), Keys (what do I contain), and Values (what information do I provide)."
          }
        ]
      }
    ]
  },
  {
    id: "modern-ai",
    title: "Modern AI",
    description: "LLMs, generative AI, and the future",
    icon: "rocket",
    color: "#FFA62B",
    requiredLevel: 4,
    lessons: [
      {
        id: "large-language-models",
        title: "Large Language Models",
        xp: 180,
        content: `
          <h2>Large Language Models (LLMs)</h2>
          <p>LLMs are massive transformer-based models trained on enormous amounts of text data. They can generate, understand, and reason about text in remarkably human-like ways.</p>

          <h3>How LLMs Work</h3>
          <p>At their core, LLMs are <strong>next-token predictors</strong>. Given a sequence of text, they predict the most likely next word (or token). Through billions of parameters and vast training data, this simple objective produces remarkably capable systems.</p>

          <h3>Key Concepts</h3>
          <ul>
            <li><strong>Parameters:</strong> The learned values in the model. GPT-3 has 175 billion, while newer models have trillions.</li>
            <li><strong>Tokenization:</strong> Breaking text into smaller units (tokens). "Understanding" might become "Under" + "standing".</li>
            <li><strong>Context Window:</strong> The maximum amount of text a model can consider at once.</li>
            <li><strong>Prompting:</strong> The art of crafting inputs to get desired outputs from the model.</li>
            <li><strong>Fine-tuning:</strong> Further training a pre-trained model on specific data for specialized tasks.</li>
          </ul>

          <h3>Training Pipeline</h3>
          <ol>
            <li><strong>Pre-training:</strong> Learn language from massive text corpora (books, websites, code)</li>
            <li><strong>Supervised Fine-tuning:</strong> Train on human-written examples of helpful responses</li>
            <li><strong>RLHF:</strong> Reinforcement Learning from Human Feedback to align with human preferences</li>
          </ol>

          <h3>Capabilities & Limitations</h3>
          <p>LLMs can write, code, analyze, translate, and reason. However, they can also "hallucinate" (generate false information confidently), have knowledge cutoffs, and may exhibit biases from training data.</p>
        `,
        quiz: [
          {
            question: "At their core, how do LLMs generate text?",
            options: [
              "By looking up answers in a database",
              "By predicting the most likely next token",
              "By copying from the internet",
              "By following hand-written rules"
            ],
            correct: 1,
            explanation: "LLMs are fundamentally next-token predictors, generating text by repeatedly predicting the most probable next token."
          },
          {
            question: "What is RLHF?",
            options: [
              "Really Large Hidden Features",
              "Reinforcement Learning from Human Feedback",
              "Recursive Language Handling Framework",
              "Random Learning Heuristic Function"
            ],
            correct: 1,
            explanation: "RLHF (Reinforcement Learning from Human Feedback) is a technique used to align LLMs with human preferences and values."
          },
          {
            question: "What is a 'hallucination' in the context of LLMs?",
            options: [
              "When the model generates images",
              "When the model runs out of memory",
              "When the model generates false information confidently",
              "When the model takes too long to respond"
            ],
            correct: 2,
            explanation: "Hallucination refers to LLMs generating plausible-sounding but factually incorrect or fabricated information."
          }
        ]
      },
      {
        id: "generative-ai",
        title: "Generative AI",
        xp: 170,
        content: `
          <h2>Generative AI</h2>
          <p>Generative AI refers to AI systems that can create new content - text, images, audio, video, and code. It's one of the most transformative applications of modern AI.</p>

          <h3>Types of Generative AI</h3>
          <ul>
            <li><strong>Text Generation:</strong> ChatGPT, Claude, Gemini - conversational AI and writing assistants</li>
            <li><strong>Image Generation:</strong> DALL-E, Midjourney, Stable Diffusion - creating images from text descriptions</li>
            <li><strong>Audio/Music:</strong> AI systems that compose music or clone voices</li>
            <li><strong>Video:</strong> AI-generated video from text prompts</li>
            <li><strong>Code:</strong> GitHub Copilot, AI coding assistants that write and debug code</li>
          </ul>

          <h3>Key Techniques</h3>
          <ul>
            <li><strong>Diffusion Models:</strong> Start with random noise and gradually refine it into coherent images. Like sculpting from marble - removing noise to reveal the image.</li>
            <li><strong>GANs (Generative Adversarial Networks):</strong> Two networks compete - a generator creates fakes, a discriminator tries to detect them. Both improve through this competition.</li>
            <li><strong>VAEs (Variational Autoencoders):</strong> Learn a compressed representation of data and generate new samples from it.</li>
            <li><strong>Autoregressive Models:</strong> Generate content token by token (like LLMs).</li>
          </ul>

          <h3>Impact on Society</h3>
          <p>Generative AI is transforming creative industries, software development, education, and more. It raises important questions about authorship, misinformation, and the future of work.</p>
        `,
        quiz: [
          {
            question: "How do diffusion models generate images?",
            options: [
              "By copying existing images from the internet",
              "By starting with noise and gradually refining it into an image",
              "By drawing pixel by pixel",
              "By combining parts of existing photos"
            ],
            correct: 1,
            explanation: "Diffusion models start with random noise and iteratively denoise it, guided by the text prompt, to produce coherent images."
          },
          {
            question: "What is a GAN?",
            options: [
              "A General Artificial Network",
              "A type of search engine",
              "Two competing networks: a generator and discriminator",
              "A type of GPU"
            ],
            correct: 2,
            explanation: "GANs (Generative Adversarial Networks) use two competing networks - a generator that creates content and a discriminator that tries to detect fakes."
          },
          {
            question: "Which of these is NOT an example of generative AI?",
            options: [
              "A spam email filter",
              "An AI image generator",
              "A chatbot writing assistant",
              "An AI music composer"
            ],
            correct: 0,
            explanation: "A spam filter is a classification system (discriminative AI), not generative AI. It categorizes existing content rather than creating new content."
          }
        ]
      },
      {
        id: "ai-ethics-future",
        title: "AI Ethics & The Future",
        xp: 200,
        content: `
          <h2>AI Ethics & The Future</h2>
          <p>As AI becomes more powerful, understanding its ethical implications and future trajectory is crucial.</p>

          <h3>Key Ethical Concerns</h3>
          <ul>
            <li><strong>Bias & Fairness:</strong> AI systems can perpetuate and amplify existing societal biases present in training data. Facial recognition has shown higher error rates for certain demographics.</li>
            <li><strong>Privacy:</strong> AI enables mass surveillance and data collection at unprecedented scales.</li>
            <li><strong>Transparency:</strong> Many AI systems are "black boxes" - we can't fully explain their decisions.</li>
            <li><strong>Job Displacement:</strong> Automation may transform or eliminate certain jobs while creating others.</li>
            <li><strong>Misinformation:</strong> Deepfakes and AI-generated content make it harder to distinguish truth from fiction.</li>
            <li><strong>AI Safety:</strong> Ensuring AI systems behave as intended, especially as they become more capable.</li>
          </ul>

          <h3>AI Alignment</h3>
          <p>The challenge of ensuring AI systems pursue goals that are aligned with human values and intentions. Key approaches include:</p>
          <ul>
            <li>Constitutional AI - building AI with built-in ethical guidelines</li>
            <li>RLHF - training AI to follow human preferences</li>
            <li>Interpretability research - understanding what's happening inside AI models</li>
          </ul>

          <h3>The Future of AI</h3>
          <ul>
            <li><strong>Multimodal AI:</strong> Systems that seamlessly handle text, images, audio, and video</li>
            <li><strong>AI Agents:</strong> Autonomous systems that can plan, use tools, and complete complex tasks</li>
            <li><strong>Scientific Discovery:</strong> AI accelerating research in medicine, materials, and climate</li>
            <li><strong>Edge AI:</strong> Running AI locally on devices instead of in the cloud</li>
          </ul>
        `,
        quiz: [
          {
            question: "What is 'AI alignment'?",
            options: [
              "Making AI run faster",
              "Ensuring AI goals match human values and intentions",
              "Aligning data in databases",
              "Making different AI models compatible"
            ],
            correct: 1,
            explanation: "AI alignment is the challenge of ensuring AI systems pursue goals that are aligned with human values and intentions."
          },
          {
            question: "Why is bias in AI a concern?",
            options: [
              "It makes AI slower",
              "AI can perpetuate and amplify existing societal biases from training data",
              "It uses more electricity",
              "Bias only affects image generation"
            ],
            correct: 1,
            explanation: "AI systems trained on biased data can perpetuate and even amplify existing societal biases, leading to unfair outcomes."
          },
          {
            question: "What are 'AI Agents'?",
            options: [
              "Human AI researchers",
              "AI sales representatives",
              "Autonomous systems that can plan, use tools, and complete tasks",
              "AI that only works on smartphones"
            ],
            correct: 2,
            explanation: "AI Agents are autonomous systems capable of planning, using tools, and completing complex multi-step tasks independently."
          }
        ]
      }
    ]
  }
];

const ACHIEVEMENTS = [
  { id: "first-lesson", title: "First Steps", description: "Complete your first lesson", icon: "star", condition: (stats) => stats.lessonsCompleted >= 1 },
  { id: "quiz-master", title: "Quiz Master", description: "Get a perfect score on any quiz", icon: "trophy", condition: (stats) => stats.perfectQuizzes >= 1 },
  { id: "three-streak", title: "On Fire", description: "Maintain a 3-day streak", icon: "fire", condition: (stats) => stats.currentStreak >= 3 },
  { id: "seven-streak", title: "Dedicated Learner", description: "Maintain a 7-day streak", icon: "fire", condition: (stats) => stats.currentStreak >= 7 },
  { id: "five-lessons", title: "Knowledge Seeker", description: "Complete 5 lessons", icon: "book", condition: (stats) => stats.lessonsCompleted >= 5 },
  { id: "all-foundations", title: "Foundation Builder", description: "Complete all Foundation lessons", icon: "building", condition: (stats) => stats.pathsCompleted.includes("foundations") },
  { id: "all-ml", title: "ML Explorer", description: "Complete all Machine Learning lessons", icon: "chart", condition: (stats) => stats.pathsCompleted.includes("machine-learning") },
  { id: "all-dl", title: "Deep Diver", description: "Complete all Deep Learning lessons", icon: "layers", condition: (stats) => stats.pathsCompleted.includes("deep-learning") },
  { id: "all-modern", title: "AI Pioneer", description: "Complete all Modern AI lessons", icon: "rocket", condition: (stats) => stats.pathsCompleted.includes("modern-ai") },
  { id: "level-5", title: "Rising Star", description: "Reach level 5", icon: "star", condition: (stats) => stats.level >= 5 },
  { id: "level-10", title: "AI Apprentice", description: "Reach level 10", icon: "gem", condition: (stats) => stats.level >= 10 },
  { id: "graduate", title: "AI Graduate", description: "Complete all lessons", icon: "graduation", condition: (stats) => stats.lessonsCompleted >= 12 },
];
