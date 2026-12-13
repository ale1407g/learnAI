# Artificial Intelligence: complete topic map

A path to understand AI and eventually build something of your own, starting from zero. You don't need to know how to code to begin: every module has a simple explanation and a no-code activity.

## How to use this map

Each module contains:

- **In simple words:** the core idea, without technical terms
- **What you need first:** the modules you should already know
- **Try it without code:** an activity for everyone
- **Topics:** what to study
- **Exercises:** those marked ⭐ are essential, the others are optional
- **Project:** something concrete to build
- **You're ready when:** the check before moving on

### Choose your path

| Path | Who it's for | What to do |
| --- | --- | --- |
| Curious | You want to understand AI without programming | Module 0, then "In simple words" and "Try it without code" in every module, plus Module 17 |
| Builder | You want to create applications with AI | Modules 0-3, 5, 7, 11, 12, 13, 15, 16, 17 and 19; the others when needed |
| Expert | You want to understand and build models from the inside | All modules, with the ⭐ exercises and all the projects |

On the Builder path you can skip a prerequisite: read "In simple words" in the missing module and come back to study it if you get stuck.

### Three rules

1. Don't do everything: the ⭐ exercises and the project are enough to move on.
2. Build early: create a small app with an LLM in the first month, even if you don't understand everything yet.
3. Learn maths when you need it: start with the essentials and return to the rest later.

## Module 0 · Understanding AI without code

**In simple words:** a normal program follows rules written by a person. A machine learning system works out the rules from examples. Almost everything else in this map explains how.

**What you need first:** nothing.

**Try it without code:** train an image classifier with your webcam on Teachable Machine (Google), then try to fool it.

- What AI, machine learning, deep learning and generative AI are, and how they nest inside each other
- Data, model, training and prediction
- A short history of AI: from rule-based systems to LLMs
- How an LLM generates text, one piece of a word at a time
- What AI does well and what it doesn't
- Why a model is confidently wrong (hallucinations)
- Writing good requests: context, examples, expected format
- Checking answers and protecting personal data

**Exercises**

- ⭐ List 10 objects or services you use and identify which ones really use machine learning
- ⭐ Ask a chatbot the same question in 5 different ways and compare the answers
- ⭐ Find 3 chatbot mistakes and verify them with a reliable source
- Train a network in TensorFlow Playground and observe what changes when you add neurons
- Train a classifier with a few very similar examples and observe how it fails

**Project:** a page that explains AI to someone you love, with an example from their daily life.

**You're ready when:** you can explain the difference between programming a rule and learning it from data, without technical terms.

## Module 1 · Prerequisites and tools

**In simple words:** before cooking, you prepare the kitchen. Here you install the tools and learn to save your work without losing it.

**What you need first:** no technical module; Module 0 helps.

**Try it without code:** write a recipe so precise that someone can follow it without asking you anything: it's the same principle as a reproducible environment.

- Using the terminal on Linux
- Git and GitHub
- Virtual environments (venv, conda) and package management (pip)
- Jupyter Notebook and Google Colab
- Editor and debugging
- GPU, CUDA and the differences between CPU and GPU
- How to read documentation and papers
- Modern environments with uv
- First steps for people who have never programmed: what a file, a program and a command are

**Exercises**

- ⭐ Create a virtual environment, install NumPy and Pandas, start Jupyter
- ⭐ Create a Git repository: commit, branch, merge and resolve a conflict
- Write a script, run from the terminal, that reads a CSV and prints basic statistics
- Compare the time of a matrix multiplication on CPU and on GPU (Colab)
- Read the abstract and introduction of a paper and summarise them in 5 lines

**Project:** a reproducible working environment (repository with requirements, README and a test notebook).

**You're ready when:** you can reproduce your environment on another computer in under 10 minutes.

## Module 2 · Programming for AI

**In simple words:** programming means giving a computer precise instructions. Python is the most used language in AI and reads almost like English.

**What you need first:** Module 1.

**Try it without code:** write in words the instructions for finding the largest number in a list, looking at only one number at a time.

- Python: syntax, data types, loops, conditions
- Functions, modules and error handling
- Object-oriented programming (classes, inheritance)
- Comprehensions, generators, lambda
- Reading and writing files (CSV, JSON)
- NumPy: arrays, broadcasting, vectorised operations
- Pandas: DataFrame, filters, groupby, merge
- Matplotlib and Seaborn for charts
- Computational complexity and basic optimisation
- Variables, input and output for absolute beginners
- Dictionaries, sets and when to use them

**Exercises**

- ⭐ Solve FizzBuzz, prime numbers and string reversal
- Write a CSV parser without libraries
- Create a Matrix class with addition and multiplication
- ⭐ Rewrite a for loop in vectorised form with NumPy and measure the speed difference
- ⭐ Do a groupby, merge and pivot on a public dataset (e.g. Titanic)
- Draw 5 different chart types from the same dataset
- Complete a set of NumPy exercises without looking up the solutions
- ⭐ Create a guess-the-number game in the terminal

**Project:** a complete exploratory analysis of a dataset with a report made of charts.

**You're ready when:** you write clean, vectorised Python without constantly checking the documentation.

## Module 3 · Software engineering and web basics

**In simple words:** making a program work once is easy. Making it work every time, for other people, and being able to change it without breaking it, is a craft.

**What you need first:** Modules 1 and 2.

**Try it without code:** draw the screens of an app on paper and, for each button, write which data it needs and where that data is saved.

- Project structure and splitting into modules
- Type hints, formatting and linting
- Automated tests with pytest
- Methodical debugging and logging
- Reading and changing code written by others
- Essential data structures and algorithms
- Databases and SQL
- HTTP, APIs and JSON
- Basic HTML, CSS and JavaScript
- Asynchronous programming
- Managing keys and secrets
- Continuous integration (GitHub Actions)
- Programming with AI assistants: specifying, reading and verifying generated code

**Exercises**

- ⭐ Write tests for an existing script of yours and fix the bugs they find
- ⭐ Design a small database and write 10 SQL queries, including joins and aggregations
- ⭐ Call an LLM's API from Python, keeping the key out of the code
- Create a web page that shows data from an API
- Find and fix a small bug in an open source project
- Have an AI assistant write a function, then find the cases it doesn't handle

**Project:** a small web app with a database, tests and an LLM that performs a useful task.

**You're ready when:** you return to a project after a month and change it without fear, because the tests warn you if you break something.

## Module 4 · Basic mathematics

**In simple words:** models see everything as numbers. Algebra organises them, calculus says how to correct errors, and probability handles uncertainty.

**What you need first:** Module 2 for the coding exercises.

**Try it without code:** imagine walking down a mountain in fog, feeling only the slope under your feet: that is the idea behind gradient descent.

### Linear algebra

- Vectors, matrices, tensors
- Dot product and matrix-vector product
- Norms and normalisation (unit vectors)
- Transpose, inverse, determinant
- Eigenvalues and eigenvectors
- SVD decomposition and PCA

### Calculus

- Functions, limits, derivatives
- Partial derivatives and gradient
- Chain rule
- Integrals (basic concepts)
- Optimisation: maxima and minima

### Probability and statistics

- Random variables and distributions (normal, binomial, uniform)
- Mean, variance, standard deviation
- Conditional probability and Bayes' theorem
- Maximum likelihood estimation
- Hypothesis tests and confidence intervals
- Correlation and covariance
- Entropy, cross-entropy and KL divergence

**Exercises**

- ⭐ Implement matrix product, norm and vector normalisation from scratch
- Compute the eigenvalues and eigenvectors of a 2x2 matrix by hand and with NumPy
- Apply PCA to a 2D dataset and draw the principal axes
- ⭐ Differentiate a composite function by hand and check it with finite differences
- ⭐ Compute by hand the gradient of the MSE for a linear regression
- Simulate 10,000 coin tosses and check the law of large numbers and the central limit theorem
- ⭐ Solve the medical test problem with Bayes' theorem
- Compute entropy, cross-entropy and KL divergence on simple distributions
- ⭐ Find the minimum of a parabola with gradient descent

**Project:** a mini maths library (vectors, matrices, numerical derivative, gradient).

**You're ready when:** you can derive by hand the gradient of the MSE and of cross-entropy with softmax.

## Module 5 · Data

**In simple words:** a model learns from what you show it. With wrong or partial examples, it learns wrong or partial things.

**What you need first:** Module 2.

**Try it without code:** ask 10 friends for their favourite film, then list why the answers don't represent the whole country.

- Types of data: tabular, text, images, audio, time series
- Collecting data and dataset sources
- Data cleaning and missing values
- Outliers and noise
- Feature engineering
- Encoding categorical variables
- Normalisation and standardisation
- Exploratory data analysis (EDA)
- Splitting into train, validation and test sets
- Bias in data and class imbalance
- Data augmentation
- Data leakage
- Labelling and annotation quality
- Synthetic data: usefulness and risks
- Licences, consent and dataset documentation

**Exercises**

- ⭐ Clean a messy dataset (missing values, duplicates, outliers)
- Compare one-hot encoding and ordinal encoding
- Compare standardisation and min-max scaling with a KNN model
- ⭐ Find a case of data leakage in an example and fix it
- Balance imbalanced classes with oversampling and undersampling
- Apply data augmentation to a set of images
- ⭐ Label 100 examples by hand with another person and measure your agreement

**Project:** a reusable preprocessing pipeline with correct data splitting.

**You're ready when:** you can explain why the scaler is fitted only on the train set.

## Module 6 · Classical machine learning

**In simple words:** these are the methods that find patterns in data without neural networks. They are often the best choice for tables.

**What you need first:** Modules 4 and 5.

**Try it without code:** invent a yes/no question game to recognise an animal: you have built a decision tree.

- What machine learning is: supervised, unsupervised, reinforcement
- Linear and polynomial regression
- Logistic regression
- k-Nearest Neighbors
- Naive Bayes
- Decision trees
- Random Forest
- Gradient Boosting (XGBoost, LightGBM)
- Support Vector Machine
- Clustering: k-means, hierarchical clustering, DBSCAN
- Dimensionality reduction: PCA, t-SNE, UMAP
- Anomaly detection
- Recommendation systems
- The scikit-learn library
- Probability calibration
- Correlation and causation, basics of causal inference

**Exercises**

- ⭐ Implement linear regression from scratch and compare it with scikit-learn
- ⭐ Implement logistic regression from scratch with gradient descent
- Write KNN from scratch
- Build a decision tree by hand (Gini index) on a mini dataset
- ⭐ Compare a single tree and a Random Forest
- ⭐ Implement k-means from scratch and use the elbow method
- Apply PCA to MNIST and visualise the digits in 2D
- Enter a Kaggle competition for beginners (Titanic or House Prices)

**Project:** a comparison of at least 5 models on a tabular dataset, with a final report.

**You're ready when:** you can choose a model for a new problem and justify the choice with data.

## Module 7 · Training, evaluation and optimisation

**In simple words:** training means trying, measuring the error and correcting, many times. Evaluating means checking on examples never seen before, like an exam.

**What you need first:** Module 6.

**Try it without code:** think of a student who memorises the solutions and describe how you would notice. That is overfitting.

- Loss functions (MSE, cross-entropy)
- Gradient descent: batch, stochastic, mini-batch
- Learning rate and scheduling
- Optimisers: Momentum, RMSprop, Adam
- Overfitting and underfitting
- Bias-variance trade-off
- Regularisation: L1, L2, dropout, early stopping
- Cross-validation
- Metrics: accuracy, precision, recall, F1, ROC-AUC, MAE, RMSE
- Confusion matrix
- Hyperparameter search
- Experiment reproducibility
- AdamW and weight decay
- Gradient clipping and warmup
- Metric uncertainty and fair comparisons

**Exercises**

- ⭐ Plot a model's learning curves
- ⭐ Show overfitting with a high-degree polynomial and fix it with L2 regularisation
- ⭐ Implement SGD, Momentum and Adam from scratch and compare them on the same function
- Write k-fold cross-validation by hand
- ⭐ Compute precision, recall and F1 from a confusion matrix
- Compare grid search and random search
- Fix the seeds and reproduce exactly the same result

**Project:** a small reusable evaluation framework (splits, metrics, charts).

**You're ready when:** you can diagnose a model (overfitting, underfitting, wrong learning rate) just by looking at the loss curves.

## Module 8 · Neural networks and deep learning

**In simple words:** a neural network is a chain of simple calculations with many knobs. Training turns each knob a little, in the direction that reduces the error.

**What you need first:** Modules 4 and 7.

**Try it without code:** solve the spiral on TensorFlow Playground by changing layers and neurons.

- The artificial neuron and the perceptron
- Activation functions: sigmoid, tanh, ReLU, softmax
- Feed-forward networks (MLP)
- Forward pass
- Backpropagation
- Weight initialisation
- Vanishing and exploding gradients
- Batch normalization and layer normalization
- Building a network from scratch with NumPy
- Frameworks: PyTorch (and a look at TensorFlow/Keras)
- Tensors, autograd, DataLoader
- The complete training loop
- Saving and loading models
- Training on a GPU
- Residual connections
- Mixed precision (FP16, BF16)
- Profiling memory and speed

**Exercises**

- Write a perceptron from scratch for the AND and OR gates and show why XOR fails
- ⭐ Solve XOR with an MLP written in NumPy
- ⭐ Do backpropagation by hand on a 2-2-1 network and verify it with gradient checking
- Train a network on MNIST in pure NumPy
- ⭐ Repeat the same exercise in PyTorch
- Compare ReLU and sigmoid and observe the vanishing gradient
- Write a training loop with checkpoints
- ⭐ Overfit a single batch (a sanity check for your code)

**Project:** your own mini autograd engine (micrograd style) with a network trained on MNIST.

**You're ready when:** you can write backpropagation without looking and explain every formula.

## Module 9 · Deep learning architectures

**In simple words:** different data needs different networks: images, sounds and sequences have different structures to exploit.

**What you need first:** Module 8.

**Try it without code:** explore CNN Explainer and observe what each layer of an image network sees.

### Computer vision

- Convolution, filters, pooling
- CNNs: LeNet, AlexNet, VGG, ResNet
- Classification, object detection (YOLO), segmentation
- Transfer learning
- Vision Transformer

### Sequences

- Recurrent networks (RNN)
- LSTM and GRU
- Time series

### Generative models

- Autoencoders and variational autoencoders
- GAN
- Diffusion models

### Other

- Graph neural networks (GNN)
- Self-supervised and contrastive learning
- Multimodal models

### Additional topics

- U-Net and segmentation
- Flow matching
- Audio: speech recognition and synthesis
- Vision-language models (CLIP)
- State space models (Mamba)

**Exercises**

- ⭐ Implement 2D convolution from scratch and apply edge filters
- ⭐ Train a CNN on CIFAR-10
- ⭐ Do transfer learning with a pre-trained ResNet on a small dataset
- Train an LSTM on a time series
- Train an autoencoder on MNIST and visualise the latent space
- Train a simple GAN on MNIST
- Visualise the feature maps of a CNN
- Train a small diffusion model on MNIST

**Project:** an image classifier on your own dataset (3 or more categories) with transfer learning.

**You're ready when:** you can choose the architecture for a new problem and explain why.

## Module 10 · Natural language and Transformers

**In simple words:** a Transformer reads a text and, for each word, decides which other words to pay attention to in order to understand its meaning.

**What you need first:** Module 8.

**Try it without code:** in the sentence "The trophy didn't fit in the suitcase because it was too big", connect "it" to the right word and explain how you knew.

- Text processing: tokenisation, stemming, lemmatisation
- Bag of words and TF-IDF
- Word embeddings: Word2Vec, GloVe
- Language models
- The attention mechanism
- Self-attention and multi-head attention
- Positional encoding
- Transformer architecture: encoder and decoder
- BERT, GPT and T5
- Modern tokenisers (BPE)
- NLP tasks: classification, translation, summarisation, question answering
- Pre-norm, RMSNorm and SwiGLU
- Rotary positions (RoPE)
- Efficient variants: multi-query and grouped-query attention, FlashAttention

**Exercises**

- Build a sentiment classifier with TF-IDF
- Train Word2Vec and try word analogies
- ⭐ Implement self-attention in NumPy
- ⭐ Write a BPE tokeniser from scratch
- ⭐ Build a Transformer encoder in PyTorch
- Visualise attention maps
- Fine-tune a small BERT for a classification task

**Project:** a small Transformer written by you, on a simple task (e.g. reversing or translating sequences).

**You're ready when:** you can draw a Transformer from memory and give the tensor dimensions at every step.

## Module 11 · Large language models (LLM)

**In simple words:** an LLM learns to predict the next piece of text from enormous amounts of text, and is then taught to be useful.

**What you need first:** Module 10.

**Try it without code:** complete "The capital of France is..." and "My favourite colour is...": where are you more certain? An LLM also assigns probabilities to continuations.

- Pre-training and scaling laws
- Datasets and cleaning for pre-training
- Supervised fine-tuning
- Instruction tuning
- RLHF and preference optimization (DPO)
- Efficient fine-tuning: LoRA and QLoRA
- Quantisation and compression
- Generation strategies: temperature, top-k, top-p
- Prompt engineering
- Context window
- RAG: embeddings, vector databases, retrieval
- Tool use and agents
- Evaluation and benchmarks of LLMs
- Hallucinations and limits
- Efficient inference: KV cache, batching
- Deduplication, filtering and tokenisation at large scale
- Mixture of Experts
- Reasoning models and test-time compute
- Reinforcement learning with verifiable rewards (GRPO)
- Distillation and synthetic data
- Advanced RAG: chunking, hybrid search, reranking
- Speculative decoding and model serving (vLLM)
- Open models, proprietary APIs and local models

**Exercises**

- ⭐ Train a character-level mini-GPT (nanoGPT style) on a text of your own
- ⭐ Generate text with different temperature, top-k and top-p values and compare the results
- Fine-tune a small model with LoRA
- ⭐ Build a RAG system with embeddings and a vector database on your own PDFs
- Create an agent with 2 or 3 tools
- ⭐ Prepare your own test set to evaluate the answers
- Quantise a model and measure quality and speed
- ⭐ Run an open model on your computer and compare it with one used via API
- Implement the KV cache in your mini-GPT

**Project:** a RAG assistant on your notes, with evaluation of its answers.

**You're ready when:** you can explain why an LLM hallucinates and how to reduce the problem.

## Module 12 · Evaluating LLMs

**In simple words:** an answer can look excellent and be wrong. Evaluating means measuring quality on many cases instead of trusting two trials that went well.

**What you need first:** Modules 7 and 11.

**Try it without code:** write 10 questions whose answers you know, ask them to two chatbots and score them with criteria decided in advance.

- Why judging by eye is misleading
- Building a test set with normal, hard and edge cases
- Automatic evaluation with exact answers or code
- Human evaluation and grading criteria
- LLM as a judge: usefulness, biases and calibration against human judgements
- Evaluating RAG: separating retrieval from the answer
- Evaluating an agent: final result, path, cost and reliability over several attempts
- Contamination and limits of public benchmarks
- Significance: when a difference is just noise
- Regression tests for every prompt or model change
- Online evaluation: user feedback and A/B tests

**Exercises**

- ⭐ Create 50 test cases for one of your applications
- ⭐ Read 50 answers, classify the errors and fix the most frequent category
- ⭐ Compare an LLM judge with your own judgements and measure the agreement
- Repeat the same evaluation 5 times and calculate the variability
- Compare two models by quality, cost and latency

**Project:** an evaluation system that starts with one command and says whether a change improves or worsens the application.

**You're ready when:** you decide whether to change a prompt or model by looking at data, not impressions.

## Module 13 · Agents and LLM applications

**In simple words:** a chatbot answers. An agent receives a goal, uses tools, looks at the result and decides the next step.

**What you need first:** Modules 3, 11 and 12.

**Try it without code:** be the human agent: write every step for organising a trip, noting the information, the tools and the moments when you would ask for confirmation.

- Fixed workflows and agents: when a simple solution is enough
- The agent loop: think, act, observe
- Designing clear tools and handling their errors
- Structured outputs
- Context engineering: what to put in the context window and what to remove
- Short-term and long-term memory
- Model Context Protocol (MCP)
- Agents that write and run code, and that use a computer
- Multi-agent systems: advantages, costs and problems
- Permissions, sandboxes and human confirmation
- Prompt injection through documents and tools
- Tracing, spending limits and error recovery
- User experience: waiting, uncertainty, corrections

**Exercises**

- ⭐ Write an agent loop from scratch, without a framework
- ⭐ Add 3 tools and make each one fail on purpose: the agent must recover
- ⭐ Solve the same task with a fixed workflow and with an agent, and compare cost and reliability
- Create an MCP server for one of your tools
- Hide a malicious instruction in a document and limit the possible damage

**Project:** an agent that does a task you really do every week, with limited permissions and evaluation.

**You're ready when:** your agent succeeds repeatably and you can explain every failure.

## Module 14 · Reinforcement learning

**In simple words:** learning by trial: actions, rewards and corrections, like training a dog.

**What you need first:** Module 8; Module 4 for the probability.

**Try it without code:** play "hot and cold" with a friend and observe how the signals change your strategy.

- Agent, environment, state, action, reward
- Markov decision processes
- Value functions and policy
- Dynamic programming
- Monte Carlo and Temporal Difference
- Q-learning and Deep Q-Network
- Policy gradient and Actor-Critic
- PPO
- Exploration versus exploitation
- Environments: Gymnasium
- Applications: games, robotics, trading
- Reward hacking: when the agent exploits the reward
- Model-based RL and offline learning
- The link with LLM post-training

**Exercises**

- ⭐ Solve a multi-armed bandit with epsilon-greedy
- Implement value iteration on a GridWorld
- ⭐ Implement tabular Q-learning on FrozenLake
- ⭐ Train a DQN on CartPole
- Implement REINFORCE (policy gradient)
- Use PPO from a library on a simple environment
- Design a wrong reward and observe how the agent exploits it

**Project:** an agent that learns to play a game, with charts of the reward over time.

**You're ready when:** you can explain the Bellman equation and the difference between on-policy and off-policy.

## Module 15 · Building your own AI

**In simple words:** here you put everything together: you start from a real problem and end with a system that works.

**What you need first:** Modules 5, 7 and 8; for an LLM project, Modules 11 and 12.

**Try it without code:** write in one sentence the problem, who it is for, and how you would know you had solved it.

- Defining the problem and the success metric
- Choosing or building the dataset
- A simple baseline
- Choosing the architecture
- Training and monitoring (loss curves, TensorBoard, Weights & Biases)
- Debugging models
- Error analysis
- Iteration and improvement
- Guided projects: image classifier, network from scratch, chatbot, mini-GPT
- Using pre-trained models (Hugging Face)
- Research experiments and reading papers
- When not to use AI
- Estimating time, data and costs
- Organising experiments: one change at a time

**Exercises**

- ⭐ Choose a real problem and write the metric and baseline in one day
- ⭐ Keep a log of your experiments in a table
- ⭐ Look at 50 errors of your model and group them by cause
- Do an ablation study: remove one component at a time and measure the effect
- Reproduce the results of a small paper

**Project:** an end-to-end personal project (data, model, evaluation, demo).

**You're ready when:** someone who doesn't know the project can reproduce it by following only the README.

## Module 16 · Deployment and MLOps

**In simple words:** a model on your computer is useful only to you. Deployment makes it available to others and keeps it under control.

**What you need first:** Modules 3 and 15.

**Try it without code:** choose an app you use and write what should happen if its AI system stopped responding.

- Exporting models (ONNX, torch.export)
- APIs with FastAPI
- Docker and containers
- Cloud and inference services
- Data and model versioning
- Production monitoring and data drift
- Testing machine learning systems
- Costs, latency and scalability
- Integration in web and mobile apps
- Authentication, usage limits and abuse protection
- Response streaming and caching
- Gradual releases and rollback
- Models in the browser and on devices (WebGPU)

**Exercises**

- ⭐ Serve a model with FastAPI
- ⭐ Put the API in a Docker container
- Export a model to ONNX and compare the latency
- ⭐ Write automated tests for the prediction function
- Simulate data drift and detect it
- Create a web page that calls your API
- Set a spending limit and an alert for a paid service

**Project:** a web app (even just local) with the model behind a containerised API.

**You're ready when:** the service handles 100 requests in a row and you can state the latency and cost per request.

## Module 17 · Ethics, safety and society

**In simple words:** a system can work well and still cause harm. Here you learn to ask who loses out and what can go wrong.

**What you need first:** Module 0 for the theory; Modules 8 and 11 for the technical exercises.

**Try it without code:** imagine an AI that chooses who to hire: list who might be treated unfairly and how you would find out.

- Bias and fairness
- Privacy and data protection (GDPR)
- Model explainability and interpretability
- Robustness and adversarial attacks
- LLM security: prompt injection, jailbreaks
- AI alignment
- Copyright and licences for data and models
- Regulation (European AI Act)
- Impact on work and society
- Energy and water consumption
- Deepfakes, disinformation and content provenance
- Dependence on AI and use by minors
- Red teaming

**Exercises**

- ⭐ Measure a model's performance by subgroup and look for bias
- Explain a prediction with SHAP or LIME
- Generate an adversarial example (FGSM) against a CNN
- ⭐ Try a prompt injection on your own chatbot and protect it
- Read the AI Act and classify one of your projects by risk level
- ⭐ Write the model card of one of your models

**Project:** an ethics and security audit of one of your projects.

**You're ready when:** you can list the limits and risks of every model you build.

## Module 18 · Advanced topics and specialisations

**In simple words:** at this point nobody can know everything. Choose a direction and go deep.

**What you need first:** it depends on the topic; usually Modules 8-11.

**Try it without code:** read the introduction of a recent paper and write which question it tries to answer.

- Statistical learning theory
- Advanced optimisation
- Bayesian methods and Gaussian processes
- Parallel and distributed computing (multi-GPU training)
- Hardware optimisation: CUDA, kernels, Triton
- Mechanistic interpretability
- Robotics and control
- AI for science, medicine and finance
- Quantum machine learning
- Distributed training: DDP, FSDP, tensor parallelism
- World models and embodied AI
- Research method: hypotheses, controls, ablations, writing

**Exercises**

- ⭐ Read one paper a month and write a one-page summary
- ⭐ Reproduce the main result of a paper
- Try distributed training (DDP), even simulated on a CPU
- Write a simple kernel in Triton or CUDA
- Contribute to an open source AI project
- Train a sparse autoencoder on the activations of a small model

**Project:** choose a specialisation and produce original work (an experiment, a short article or a tool).

**You're ready when:** you can read a recent paper and reproduce its core.

## Module 19 · Creating something great

**In simple words:** technique tells you how to build. The harder question remains: what is worth building, and for whom?

**What you need first:** Modules 0 and 3; the others depend on the project. Start thinking about it from day one.

**Try it without code:** talk to 5 people about a problem they have. Ask what they do today to solve it, without proposing your idea.

- Finding important problems you know closely
- Talking to users and observing what they do
- Developing taste: studying excellent products and research and understanding why they work
- Reducing an idea to the smallest version that tests it
- Fast prototypes and the willingness to throw them away
- Choosing between an API, an open model, fine-tuning and a model from scratch
- What makes a project hard to copy: data, experience, community
- Design, accessibility and clear language
- Measuring whether it's really useful: do people come back?
- Costs, sustainability and licences
- Publishing, telling the story of your work and collecting criticism
- Finding collaborators and mentors
- Persistence: choosing one project and carrying it on for months

**Exercises**

- ⭐ Write down 20 problems that bother you and choose the 3 most important
- ⭐ Build a prototype in a weekend and watch 5 people use it without helping them
- ⭐ Publish something every month: code, a demo or an article
- Write in advance which results would make you change direction
- Take apart a product you admire and explain its choices

**Project:** a work of your own, used by people you don't know and improved for at least 3 months thanks to what they tell you.

**You're ready when:** someone would complain if your project disappeared.

## Recommended study order

1. Module 0: understanding AI, for everyone
2. Modules 1, 2 and 3: tools, Python and software. If you already know basic Python, move quickly through Module 2 and focus on NumPy and Pandas
3. Module 4: only vectors, matrices, derivatives, the chain rule and basic probability; the rest when needed
4. Modules 5, 6 and 7: data and classical machine learning
5. Modules 8 and 9: deep learning
6. Modules 10 and 11: Transformers and LLMs
7. Modules 12 and 13: evaluation and agents
8. Modules 15, 16 and 17: complete project, release, ethics and safety
9. Modules 14 and 18: according to interest
10. Module 19: alongside everything else, from day one

## Final projects

1. A deep learning library from scratch (autograd, layers, optimisers)
2. A mini-GPT trained on your own corpus
3. A RAG application on your documents, with automatic evaluation
4. An agent that does a real task reliably
5. A reinforcement learning agent that plays a game
6. An original project, from the problem to real users

Three excellent projects are better than six left half finished.

## Study plan

Indicative times for the Expert path, at about 10 hours a week. Everyone has their own pace: what counts is "You're ready when", not the calendar.

| Phase | Modules | Duration | Milestone |
| --- | --- | --- | --- |
| 1. Basics | 0, 1, 2, 3, 4 | 3-4 months | A small app with an LLM and a mini maths library |
| 2. Machine learning | 5, 6, 7 | 3 months | One Kaggle competition completed |
| 3. Deep learning | 8, 9 | 3-4 months | Your own autograd and an image classifier |
| 4. Transformers and LLMs | 10, 11 | 3-4 months | Mini-GPT and RAG assistant |
| 5. Applications | 12, 13, 15, 16, 17 | 4-5 months | An evaluated agent and a published project |
| 6. Specialisation | 14, 18, 19 | no end | Original work used by others |

## Study method

- Every concept in four steps: theory, implementation from scratch, use with a library, application to a real problem
- Half of your time building, not just watching videos
- Try alone for 30 minutes before looking up the solution or asking an AI
- Use AI as a tutor: ask for hints, questions and criticism, not the finished solution
- An error notebook: what broke, why, how you fixed it
- Explain every topic aloud to a beginner
- Spaced repetition: review topics after 1 day, 1 week, 1 month
- One paper a month from Module 8 onwards
- Get corrected: publish your code, ask for reviews, join a community
- If you're stuck, shrink the problem until it works, then add one piece at a time

## Glossary for beginners

| Term | Simple meaning |
| --- | --- |
| Agent | A system that uses tools and decides the steps to reach a goal |
| Hallucination | An invented answer presented as true |
| Training | The phase in which the model learns from examples |
| Dataset | A collection of examples used to train or evaluate |
| Embedding | A list of numbers that represents the meaning of a text or image |
| Fine-tuning | Extra training of an existing model for a specific task |
| Loss function | A measure of how wrong the model is |
| GPU | A processor able to do very many calculations in parallel |
| Gradient | Shows in which direction to change the parameters; to reduce the error you go the opposite way |
| Inference | Using a model that is already trained |
| LLM | A large model trained on enormous amounts of text |
| Model | A function with adjustable parameters that turns an input into a result |
| Overfitting | The model memorises the examples and fails on new ones |
| Parameters (weights) | Internal numbers that the model adjusts while learning |
| Prompt | The text or instruction given to the model |
| RAG | A technique that finds useful documents and passes them to the model before it answers |
| Neural network | A model made of layers of simple calculations connected together |
| Token | A piece of text, often part of a word, that the model reads or generates |
| Transformer | The architecture behind almost all LLMs |

## Fundamental papers

**Deep learning basics**

- Adam: A Method for Stochastic Optimization
- Dropout
- Batch Normalization
- Deep Residual Learning (ResNet)

**Transformers and LLMs**

- Attention Is All You Need
- BERT
- Language Models are Few-Shot Learners (GPT-3)
- Scaling Laws for Neural Language Models
- Training Compute-Optimal Large Language Models (Chinchilla)
- RoFormer (RoPE)
- FlashAttention
- Switch Transformers (mixture of experts)
- LoRA

**Post-training, reasoning and agents**

- Training Language Models to Follow Instructions (InstructGPT)
- Direct Preference Optimization (DPO)
- Chain-of-Thought Prompting
- DeepSeek-R1
- Retrieval-Augmented Generation (RAG)
- ReAct

**Images and generative models**

- Generative Adversarial Nets
- Denoising Diffusion Probabilistic Models
- An Image is Worth 16x16 Words (Vision Transformer)
- Learning Transferable Visual Models From Natural Language Supervision (CLIP)

**Reinforcement and interpretability**

- Playing Atari with Deep Reinforcement Learning (DQN)
- Proximal Policy Optimization (PPO)
- Toy Models of Superposition

## Resources

**Without code**

- Elements of AI, University of Helsinki (free course)
- Teachable Machine (Google)
- TensorFlow Playground
- CNN Explainer and Transformer Explainer (interactive visualisations)
- 3Blue1Brown, series on neural networks and linear algebra (videos)

**With code**

- Andrej Karpathy, Neural Networks: Zero to Hero (videos)
- Andrew Ng, Machine Learning Specialization
- fast.ai, Practical Deep Learning
- Stanford courses CS229, CS231n, CS224n and CS336 (online materials)
- Hugging Face, courses and documentation
- Kaggle, for datasets and competitions

**Books**

- Deisenroth, Faisal, Ong, Mathematics for Machine Learning
- Goodfellow, Bengio, Courville, Deep Learning
- Simon Prince, Understanding Deep Learning
- Sutton and Barto, Reinforcement Learning: An Introduction
- Chip Huyen, AI Engineering

## Final checklist

**For everyone**

- [ ] I can explain what AI is to a beginner
- [ ] I recognise a hallucination and know how to verify an answer
- [ ] I know which data not to share with an AI service

**For builders**

- [ ] I have published an app with an LLM
- [ ] I have built a RAG system
- [ ] I have written an agent without a framework
- [ ] I evaluate systems with a test set of my own
- [ ] I have put a model behind an API
- [ ] I identify the biases, risks and limits of my models

**For those who go deep**

- [ ] I can derive backpropagation by hand
- [ ] I have written a neural network from scratch
- [ ] I have trained a Transformer
- [ ] I have fine-tuned a model
- [ ] I have reproduced the results of a paper
- [ ] I have created something original that other people use
