export const INTERNET_RESOURCES = [
  // === BOOKS (Free Online) ===
  {
    id: 'book-d2l',
    title: 'Dive into Deep Learning (D2L)',
    author: 'Aston Zhang, Zachary C. Lipton, Mu Li, Alexander J. Smola',
    category: 'Books',
    level: 'Beginner → Advanced',
    url: 'https://d2l.ai/',
    whyRead: 'Interactive, code-first textbook with executable PyTorch, NumPy, and TensorFlow notebooks covering math, CNNs, RNNs, and Transformers.',
    tags: ['PyTorch', 'Interactive', 'Free Book']
  },
  {
    id: 'book-udl',
    title: 'Understanding Deep Learning',
    author: 'Simon J.D. Prince',
    category: 'Books',
    level: 'Intermediate',
    url: 'https://udlbook.github.io/',
    whyRead: 'Crystal-clear modern diagrams explaining neural networks, Transformers, diffusion models, and deep learning theory without fluff.',
    tags: ['Diagrams', 'Transformers', 'Diffusion']
  },
  {
    id: 'book-isl',
    title: 'An Introduction to Statistical Learning (ISLP)',
    author: 'Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani',
    category: 'Books',
    level: 'Beginner',
    url: 'https://www.statlearning.com/',
    whyRead: 'The gold-standard starting textbook for classical ML (regression, trees, boosting, clustering) with a Python edition.',
    tags: ['Classical ML', 'Python', 'Statistics']
  },
  {
    id: 'book-goodfellow',
    title: 'Deep Learning (The MIT Press Bible)',
    author: 'Ian Goodfellow, Yoshua Bengio, Aaron Courville',
    category: 'Books',
    level: 'Advanced',
    url: 'https://www.deeplearningbook.org/',
    whyRead: 'Foundational theory book covering linear algebra, probability, optimization, regularization, and generative models.',
    tags: ['Theory', 'Math', 'Free Online']
  },
  {
    id: 'book-murphy',
    title: 'Probabilistic Machine Learning (Intro & Advanced Topics)',
    author: 'Kevin P. Murphy',
    category: 'Books',
    level: 'Advanced',
    url: 'https://github.com/probml/pml-book',
    whyRead: 'Encyclopedic open-access two-volume series unifying classical probabilistic ML and modern deep generative models.',
    tags: ['Bayesian', 'Graduate Level', 'Open Access']
  },

  // === VIDEO COURSES & TUTORIALS ===
  {
    id: 'course-karpathy',
    title: 'Neural Networks: Zero to Hero',
    author: 'Andrej Karpathy',
    category: 'Tutorials & Courses',
    level: 'Intermediate → Advanced',
    url: 'https://github.com/karpathy/nn-zero-to-hero',
    whyRead: 'Build micrograd (autograd), makemore, a BPE tokenizer, and GPT-2 completely from scratch in pure Python & PyTorch.',
    tags: ['GPT From Scratch', 'Autograd', 'YouTube + Code']
  },
  {
    id: 'course-karpathy-yt',
    title: 'Neural Networks: Zero to Hero (YouTube Playlist)',
    author: 'Andrej Karpathy',
    category: 'Tutorials & Courses',
    level: 'Intermediate → Advanced',
    url: 'https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ',
    whyRead: 'Step-by-step video walkthroughs spelling out every tensor operation from a single neuron to a Transformer LLM.',
    tags: ['Video Series', 'PyTorch', 'LLM']
  },
  {
    id: 'course-fastai',
    title: 'Practical Deep Learning for Coders',
    author: 'Jeremy Howard & Rachel Thomas (fast.ai)',
    category: 'Tutorials & Courses',
    level: 'Beginner → Intermediate',
    url: 'https://www.fast.ai/',
    whyRead: 'Top-down coding approach: build working vision, tabular, and NLP models on day one before unpacking the math.',
    tags: ['Hands-On', 'PyTorch', 'Top-Down']
  },
  {
    id: 'course-hf-learn',
    title: 'Hugging Face Learn (NLP, Agents, Diffusion & Audio)',
    author: 'Hugging Face',
    category: 'Tutorials & Courses',
    level: 'Intermediate → Frontier',
    url: 'https://huggingface.co/learn',
    whyRead: 'Industry-standard free courses teaching Transformers, tokenizers, fine-tuning open-weights LLMs, diffusion, and AI Agents.',
    tags: ['Transformers', 'Agents', 'Fine-Tuning']
  },
  {
    id: 'course-3b1b',
    title: '3Blue1Brown — Neural Networks & Linear Algebra',
    author: 'Grant Sanderson',
    category: 'Tutorials & Courses',
    level: 'Beginner',
    url: 'https://www.3blue1brown.com/',
    whyRead: 'Unmatched visual animations building deep intuition for matrix transformations, backpropagation, and attention.',
    tags: ['Visual Math', 'Intuition', 'Beginner Friendly']
  },
  {
    id: 'course-cs231n',
    title: 'Stanford CS231n: Deep Learning for Computer Vision',
    author: 'Stanford University',
    category: 'Tutorials & Courses',
    level: 'Intermediate → Advanced',
    url: 'https://cs231n.stanford.edu/',
    whyRead: 'Legendary university notes and assignments covering CNNs, backpropagation, batch normalization, and ResNets.',
    tags: ['Computer Vision', 'CNNs', 'Course Notes']
  },

  // === ARTICLES & LANDMARK RESEARCH PAPERS ===
  {
    id: 'art-illustrated-transformer',
    title: 'The Illustrated Transformer',
    author: 'Jay Alammar',
    category: 'Articles & Papers',
    level: 'Intermediate',
    url: 'https://jalammar.github.io/illustrated-transformer/',
    whyRead: 'The most beloved visual explanation of Queries, Keys, Values, Multi-Head Attention, and Positional Encoding.',
    tags: ['Visual Guide', 'Attention', 'Transformer']
  },
  {
    id: 'art-illustrated-gpt2',
    title: 'The Illustrated GPT-2 (Visualizing Transformer Language Models)',
    author: 'Jay Alammar',
    category: 'Articles & Papers',
    level: 'Intermediate',
    url: 'https://jalammar.github.io/illustrated-gpt2/',
    whyRead: 'Follows a single token step-by-step through decoder-only GPT blocks.',
    tags: ['GPT-2', 'Decoder', 'Visual']
  },
  {
    id: 'art-illustrated-sd',
    title: 'The Illustrated Stable Diffusion',
    author: 'Jay Alammar',
    category: 'Articles & Papers',
    level: 'Intermediate → Advanced',
    url: 'https://jalammar.github.io/illustrated-stable-diffusion/',
    whyRead: 'Breaks down CLIP text encoders, latent U-Nets, and reverse diffusion denoising in plain diagrams.',
    tags: ['Diffusion', 'Image Gen', 'Visual']
  },
  {
    id: 'art-lillog-attn',
    title: 'Attention? Attention! & The Transformer Family v2.0',
    author: 'Lilian Weng (Lil’Log)',
    category: 'Articles & Papers',
    level: 'Advanced',
    url: 'https://lilianweng.github.io/posts/2023-01-27-the-transformer-family-v2/',
    whyRead: 'Rigorous mathematical survey of modern attention variants, positional embeddings (RoPE/ALiBi), and efficiency tricks.',
    tags: ['Math', 'RoPE', 'Architecture Survey']
  },
  {
    id: 'art-lillog-diffusion',
    title: 'What are Diffusion Models?',
    author: 'Lilian Weng (Lil’Log)',
    category: 'Articles & Papers',
    level: 'Advanced',
    url: 'https://lilianweng.github.io/posts/2021-07-11-diffusion-models/',
    whyRead: 'Clean derivation of DDPMs, score-matching, and classifier-free guidance.',
    tags: ['Generative AI', 'Diffusion', 'Derivations']
  },
  {
    id: 'art-distill',
    title: 'Distill.pub Interactive Machine Learning Archive',
    author: 'Distill Editorial Team',
    category: 'Articles & Papers',
    level: 'Intermediate → Advanced',
    url: 'https://distill.pub/',
    whyRead: 'Peer-reviewed interactive visual essays on feature visualization, momentum, and neural network circuits.',
    tags: ['Interactive Essays', 'Interpretability']
  },
  {
    id: 'paper-resnet',
    title: 'Deep Residual Learning for Image Recognition (ResNet)',
    author: 'Kaiming He et al. (2015)',
    category: 'Articles & Papers',
    level: 'Intermediate',
    url: 'https://arxiv.org/abs/1512.03385',
    whyRead: 'Introduced skip connections (F(x) + x), enabling ultra-deep vision and modern Transformer residual streams.',
    tags: ['arXiv Paper', 'Skip Connections', 'CNN']
  },
  {
    id: 'paper-attention',
    title: 'Attention Is All You Need (The Transformer Paper)',
    author: 'Vaswani et al. (2017)',
    category: 'Articles & Papers',
    level: 'Advanced',
    url: 'https://arxiv.org/abs/1706.03762',
    whyRead: 'The historic paper that replaced RNNs with parallel Self-Attention, launching the LLM revolution.',
    tags: ['arXiv Paper', 'Transformer', 'Landmark']
  },
  {
    id: 'paper-chinchilla',
    title: 'Training Compute-Optimal Large Language Models (Chinchilla)',
    author: 'Hoffmann et al. (2022)',
    category: 'Articles & Papers',
    level: 'Frontier',
    url: 'https://arxiv.org/abs/2203.15556',
    whyRead: 'Proved that parameters and training tokens should scale together (~20 tokens per parameter) for optimal compute.',
    tags: ['arXiv Paper', 'Scaling Laws', 'LLM']
  },
  {
    id: 'paper-deepseek-r1',
    title: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via RL',
    author: 'DeepSeek-AI (2025)',
    category: 'Articles & Papers',
    level: 'Frontier',
    url: 'https://arxiv.org/abs/2501.12948',
    whyRead: 'Demonstrated how pure reinforcement learning (GRPO) sparks emergent multi-step chain-of-thought reasoning.',
    tags: ['arXiv Paper', 'Reasoning RL', 'Open Weights']
  },

  // === INTERACTIVE WEBSITES & PLAYGROUNDS ===
  {
    id: 'site-pytorch',
    title: 'PyTorch Official Tutorials',
    author: 'PyTorch Foundation',
    category: 'Websites & Hubs',
    level: 'Beginner → Advanced',
    url: 'https://pytorch.org/tutorials/',
    whyRead: 'Official hands-on guides for tensors, autograd, DataLoaders, distributed DDP/FSDP training, and torch.compile.',
    tags: ['Framework', 'Docs', 'FSDP']
  },
  {
    id: 'site-sklearn',
    title: 'Scikit-Learn User Guide & Visual Examples',
    author: 'scikit-learn',
    category: 'Websites & Hubs',
    level: 'Beginner',
    url: 'https://scikit-learn.org/stable/user_guide.html',
    whyRead: 'Cleanest reference for classical ML algorithms, pipelines, preprocessing, and evaluation metrics.',
    tags: ['Tabular ML', 'Reference', 'Python']
  },
  {
    id: 'site-tf-playground',
    title: 'TensorFlow Neural Network Playground',
    author: 'Google / TensorFlow',
    category: 'Websites & Hubs',
    level: 'Beginner',
    url: 'https://playground.tensorflow.org/',
    whyRead: 'Tinker with layers, neurons, activations, and learning rates right in your browser to see decision boundaries form.',
    tags: ['Interactive', 'Browser Lab', 'Visual']
  },
  {
    id: 'site-kaggle',
    title: 'Kaggle Learn & Notebooks',
    author: 'Kaggle',
    category: 'Websites & Hubs',
    level: 'Beginner → Intermediate',
    url: 'https://www.kaggle.com/learn',
    whyRead: 'Bite-sized interactive Python/ML micro-courses plus free GPU notebooks and real-world datasets.',
    tags: ['Free GPUs', 'Datasets', 'Competitions']
  },
  {
    id: 'site-hf-hub',
    title: 'Hugging Face Hub & Daily Papers',
    author: 'Hugging Face',
    category: 'Websites & Hubs',
    level: 'Intermediate → Frontier',
    url: 'https://huggingface.co/papers',
    whyRead: 'Download open-weights models (Qwen, Llama, Mistral), datasets, and track daily top AI research papers.',
    tags: ['Open Models', 'Datasets', 'Daily Papers']
  },
  {
    id: 'site-colab',
    title: 'Google Colab (Free Cloud Jupyter + GPU)',
    author: 'Google',
    category: 'Websites & Hubs',
    level: 'Beginner → Frontier',
    url: 'https://colab.research.google.com/',
    whyRead: 'Run every Python & PyTorch lesson on this site directly in your browser with zero local setup.',
    tags: ['Cloud Notebook', 'Free T4 GPU', 'Python']
  }
];

export const AI_GLOSSARY = [
  {
    term: 'Tensor',
    level: 'Beginner',
    meaning: 'A multi-dimensional grid of numbers (0D scalar, 1D vector, 2D matrix, 3D+ tensor) that GPUs process in parallel.'
  },
  {
    term: 'Epoch vs. Step',
    level: 'Beginner',
    meaning: 'One step updates weights using one mini-batch of data. One epoch means the model has seen the entire dataset once.'
  },
  {
    term: 'Overfitting',
    level: 'Beginner',
    meaning: 'When a model memorizes training examples (including noise) instead of learning general rules—high train accuracy, poor test accuracy.'
  },
  {
    term: 'Backpropagation',
    level: 'Intermediate',
    meaning: 'Applying the Calculus Chain Rule backward from the loss to compute how much each weight contributed to the error.'
  },
  {
    term: 'Token',
    level: 'Intermediate',
    meaning: 'A sub-word piece of text (roughly ~3–4 characters in English) converted into an integer ID before entering an LLM.'
  },
  {
    term: 'Self-Attention',
    level: 'Advanced',
    meaning: 'A mechanism letting every token look at all prior tokens and dynamically blend context using Query-Key-Value similarity.'
  },
  {
    term: 'LoRA / QLoRA',
    level: 'Frontier',
    meaning: 'Low-Rank Adaptation: freezing a massive LLM and training tiny side matrices (A & B) so fine-tuning fits on a single consumer GPU.'
  },
  {
    term: 'RAG (Retrieval-Augmented Generation)',
    level: 'Frontier',
    meaning: 'Searching a vector database of your documents first and injecting relevant excerpts into the LLM prompt for factual, up-to-date answers.'
  },
  {
    term: 'Mixture of Experts (MoE)',
    level: 'Frontier',
    meaning: 'A sparse architecture where a learned router activates only 2–8 specialized sub-networks per token, giving huge capacity at fast speeds.'
  },
  {
    term: 'Quantization (INT4 / FP8)',
    level: 'Frontier',
    meaning: 'Compressing model weights from 16-bit floats down to 8-bit or 4-bit numbers so large models fit in less VRAM and run faster.'
  }
];
