# NeuralForge Academy

An interactive AI & Machine Learning learning platform built to take learners from **first-principles math** and **2-parameter models** all the way to **Transformers, Mini-GPT, LoRA/QLoRA, RAG, and Mixture-of-Experts (MoE)**—combining plain-English intuition, runnable Python/PyTorch code, live browser labs, and a curated library of open-access resources.

**Live Demo (Cloudflare Workers):** https://neuralforge-academy.shailesh-suthar.workers.dev/  
**GitHub Repository:** https://github.com/Shailesh369545/neuralforge-academy

---

## Features

- **6-Stage Mastery Roadmap & Progress Tracking**  
  Structured progression across 6 stages (11 hands-on lessons/models) with quick-start tracks for beginners, deep learning builders, and LLM engineers, plus `localStorage`-backed lesson completion tracking.
- **Curriculum & Code**  
  Step-by-step explanations paired with clean Python, NumPy, scikit-learn, and PyTorch code examples with copy support.
- **3 Interactive Browser Labs**
  - **Gradient Descent Lab** — Interactive HTML5 Canvas visualizer for linear/polynomial curve fitting and learning-rate tuning.
  - **Neuron & Activation Lab** — Experiment with weights, biases, and activation behavior in real time.
  - **Self-Attention Lab** — Visual exploration of Scaled Dot-Product Self-Attention weights.
- **Internet Vault (Curated Resource Library)**  
  Verified open-access **Books**, **Tutorials & Courses**, **Articles & Papers**, and **Websites & Hubs**, with bookmarking and the ability to add custom resources (persisted in `localStorage`).
- **Scale Ladder & Plain-English Glossary**  
  Compare model tiers from tiny CPU-trained linear models to 671B+ sparse MoE systems, alongside a searchable jargon-free AI/ML glossary.

---

## Curriculum Overview

| Stage | Topic | Lessons Included |
| --- | --- | --- |
| **Stage 1** | Foundations: Math, Tensors & Gradient Descent | 1.1 Linear Regression From Scratch • 1.2 Vectors, Matrices & Dot Products in NumPy |
| **Stage 2** | Classical Machine Learning (Tabular AI) | 2.1 Classification & Random Forests • 2.2 Unsupervised Learning: K-Means Clustering |
| **Stage 3** | Small Neural Networks & Autograd From Scratch | 3.1 Mini Autograd Engine & Neuron From Scratch • 3.2 Multi-Layer Perceptron (MLP) in PyTorch |
| **Stage 4** | Computer Vision (CNNs / ResNets) & Sequences | 4.1 Convolutional Neural Networks & ResNet Skip Connections |
| **Stage 5** | Transformers & Small Language Models (SLMs) | 5.1 Scaled Dot-Product Self-Attention • 5.2 Complete Mini-GPT (SLM) |
| **Stage 6** | Large Language Models (LLMs), Fine-Tuning, RAG & MoE | 6.1 Fine-Tuning with LoRA / QLoRA • 6.2 RAG Vector Search & Mixture-of-Experts (MoE) |

---

## Tech Stack

- **Frontend:** React 19, Vite 6
- **Icons:** Lucide React (`lucide-react`)
- **UI & Visualization:** Custom CSS, HTML5 Canvas, browser `localStorage`
- **Deployment:** Cloudflare Workers — https://neuralforge-academy.shailesh-suthar.workers.dev/

---

## Project Structure

```text
neuralforge-academy/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── CodeBlock.jsx
    │   ├── CurriculumView.jsx
    │   ├── InteractiveLabs.jsx
    │   ├── ResourceLibrary.jsx
    │   └── ScaleAndGlossaryView.jsx
    └── data/
        ├── curriculum.js
        └── resources.js
```

---

## Running Locally

### Prerequisites

- Node.js (v18+ recommended) and npm

### Setup & Commands

```bash
# Clone the repository
git clone https://github.com/Shailesh369545/neuralforge-academy.git
cd neuralforge-academy

# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```
