export const CURRICULUM_STAGES = [
  {
    id: 'stage-1',
    number: 1,
    level: 'Beginner',
    badgeClass: 'badge-beginner',
    title: 'Foundations: Math, Tensors & Gradient Descent',
    tagline: 'Understand how machines learn from numbers using slopes, vectors, and loss minimization.',
    scaleLabel: '2 – 10 Parameters (Toy Models)',
    estimatedHours: '4–6 hrs',
    lessons: [
      {
        id: '1-1-linear-regression',
        title: '1.1 Your First AI Model: Linear Regression From Scratch',
        summary: 'Learn the core loop of ALL machine learning: Predict → Measure Error → Adjust Weights.',
        intuition:
          'Imagine guessing house prices from square footage. You start with a random line y = w*x + b. Every time your guess is too high or too low, Gradient Descent nudges the slope (w) and intercept (b) slightly in the direction that shrinks the error.',
        keyFormula: 'y_hat = w * x + b   |   MSE Loss = mean((y_hat - y)^2)',
        params: '2 parameters (w, b)',
        dataset: 'Synthetic / Tabular (100 rows)',
        hardware: 'Any CPU (< 1 ms)',
        archFlow: ['Input x', 'Multiply by Weight w', 'Add Bias b', 'Prediction y_hat', 'MSE Loss', 'Gradient Step'],
        filename: '01_linear_regression_scratch.py',
        code: `import numpy as np

# 1. Create simple training data: y = 3x + 2 (with tiny noise)
np.random.seed(42)
X = np.linspace(0, 10, 50)
y = 3.0 * X + 2.0 + np.random.randn(50) * 0.5

# 2. Initialize model parameters randomly
w, b = 0.0, 0.0
lr = 0.01  # learning rate (step size)

# 3. Training Loop (Gradient Descent)
for epoch in range(500):
    y_pred = w * X + b
    loss = np.mean((y_pred - y) ** 2)

    # Gradients (derivatives of MSE loss w.r.t. w and b)
    dw = np.mean(2 * (y_pred - y) * X)
    db = np.mean(2 * (y_pred - y))

    # Update parameters in the opposite direction of the gradient
    w -= lr * dw
    b -= lr * db

    if epoch % 100 == 0:
        print(f"Epoch {epoch:3d} | Loss: {loss:.4f} | w={w:.3f}, b={b:.3f}")

print(f"Learned Model: y = {w:.2f}x + {b:.2f}")`,
        takeaways: [
          'Every ML model—from 2 parameters to 500 billion parameters—follows Forward Pass → Loss → Backward Gradients → Optimizer Step.',
          'Too large a learning rate (lr) causes the loss to explode; too small makes learning painfully slow.'
        ]
      },
      {
        id: '1-2-numpy-tensors',
        title: '1.2 Vectors, Matrices & Dot Products in NumPy',
        summary: 'Why GPUs love matrix multiplication and how every neural layer is just Y = XW + b.',
        intuition:
          'A single number is a scalar. A list of numbers (like a house with [size, bedrooms, age]) is a vector. A table of 1,000 houses is a matrix (2D tensor). A dot product combines features with weights in one fast parallel operation.',
        keyFormula: 'Z = X @ W + b   (Matrix Multiply + Broadcast Bias)',
        params: '12 – 1,000 parameters',
        dataset: 'Feature Matrices',
        hardware: 'CPU / NumPy BLAS',
        archFlow: ['Batch Matrix (N, D_in)', 'Weight Matrix (D_in, D_out)', 'Matrix Multiply (@)', 'Bias Vector (D_out)', 'Output (N, D_out)'],
        filename: '02_tensors_and_dot_product.py',
        code: `import numpy as np

# Batch of 3 samples, each with 4 features (e.g. size, rooms, age, distance)
X = np.array([
    [1200, 3, 10, 2.5],
    [1800, 4,  5, 1.2],
    [ 850, 2, 20, 4.0]
], dtype=np.float32)

# Weight matrix mapping 4 input features -> 2 output scores
W = np.random.randn(4, 2) * 0.01
b = np.zeros(2)

# One linear layer forward pass for all 3 samples at once!
out = X @ W + b
print("Input shape:", X.shape)
print("Output shape:", out.shape)
print("Predictions:\\n", out)`,
        takeaways: [
          'Always check tensor shapes! Most deep learning bugs are mismatched dimensions.',
          'Vectorizing with `@` (matrix multiply) is 100x faster than Python `for` loops.'
        ]
      }
    ],
    quiz: [
      {
        question: 'What does the learning rate (lr) control in Gradient Descent?',
        options: [
          'How big each parameter update step is per iteration',
          'The number of layers in the neural network',
          'The total number of training samples in the dataset'
        ],
        answer: 0,
        explanation: 'The learning rate scales the gradient step: w = w - lr * dw. Too high overshoots; too low converges slowly.'
      },
      {
        question: 'If X has shape (32, 10) and W has shape (10, 64), what is the shape of X @ W?',
        options: ['(10, 10)', '(32, 64)', '(64, 32)'],
        answer: 1,
        explanation: 'Matrix multiplication (32, 10) @ (10, 64) contracts the inner dimension 10, yielding (32, 64).'
      }
    ]
  },
  {
    id: 'stage-2',
    number: 2,
    level: 'Beginner',
    badgeClass: 'badge-beginner',
    title: 'Classical Machine Learning (Tabular AI)',
    tagline: 'Master classification, decision trees, ensembles, and evaluation metrics with scikit-learn.',
    scaleLabel: '100 – 100K Parameters / Trees',
    estimatedHours: '6–8 hrs',
    lessons: [
      {
        id: '2-1-logistic-and-rf',
        title: '2.1 Classification & Random Forests (Real Tabular Pipeline)',
        summary: 'Predict categories (spam/not-spam, disease risk) and avoid overfitting with Train/Test splits.',
        intuition:
          'While Linear Regression predicts continuous numbers, Logistic Regression squashes outputs between 0 and 1 (probabilities) using Sigmoid. Random Forests go further by growing hundreds of diverse Decision Trees and taking a majority vote.',
        keyFormula: 'Sigmoid(z) = 1 / (1 + exp(-z))   |   Binary Cross-Entropy Loss',
        params: '100 trees × depth 6 (~6,000 split nodes)',
        dataset: 'Breast Cancer / Iris / Tabular CSV',
        hardware: 'CPU (< 1 sec)',
        archFlow: ['Raw Features', 'Train/Test Split', 'StandardScaler / Trees', 'Cross-Validation', 'Accuracy / F1 / ROC-AUC'],
        filename: '03_classical_ml_pipeline.py',
        code: `from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report

# 1. Load dataset & split BEFORE touching statistics (prevents data leakage!)
data = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target, test_size=0.2, random_state=42, stratify=data.target
)

# 2. Logistic Regression with scaling
lr_model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
lr_model.fit(X_train, y_train)

# 3. Random Forest (nonlinear tree ensemble, needs no feature scaling)
rf_model = RandomForestClassifier(n_estimators=200, max_depth=8, random_state=42)
rf_model.fit(X_train, y_train)

print("Logistic Regression Test Acc:", lr_model.score(X_test, y_test))
print("Random Forest Test Acc:", rf_model.score(X_test, y_test))
print(classification_report(y_test, rf_model.predict(X_test)))`,
        takeaways: [
          'For tabular spreadsheets (CSV/SQL data), Gradient Boosted Trees (XGBoost/LightGBM) and Random Forests often beat deep neural networks!',
          'Always split Train and Test data before computing scaling means/stds to avoid data leakage.'
        ]
      },
      {
        id: '2-2-kmeans-clustering',
        title: '2.2 Unsupervised Learning: K-Means Clustering',
        summary: 'Discover hidden customer segments or topic groups when you have zero labels.',
        intuition:
          'Drop K pins (centroids) onto a map of data points. Assign every point to its nearest pin, move each pin to the average center of its assigned points, and repeat until the pins stop moving.',
        keyFormula: 'Minimize sum of squared distances ||x_i - mu_k||^2',
        params: 'K centroids × D dimensions',
        dataset: 'Unlabeled Vectors / Embeddings',
        hardware: 'CPU',
        archFlow: ['Unlabeled Points', 'Init K Centroids', 'Assign Nearest Cluster', 'Recompute Means', 'Converged Clusters'],
        filename: '04_kmeans_clustering.py',
        code: `import numpy as np
from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs

# Generate 300 unlabeled points around 4 clusters
X, _ = make_blobs(n_samples=300, centers=4, cluster_std=0.8, random_state=42)

kmeans = KMeans(n_clusters=4, n_init="auto", random_state=42)
labels = kmeans.fit_predict(X)

print("Cluster centers:\\n", np.round(kmeans.cluster_centers_, 2))
print("Inertia (compactness score):", round(kmeans.inertia_, 2))`,
        takeaways: [
          'Unsupervised learning finds structure without labels—useful for anomaly detection, customer segmentation, and compressing embeddings.'
        ]
      }
    ],
    quiz: [
      {
        question: 'Why should you split into Train and Test sets BEFORE fitting StandardScaler?',
        options: [
          'To make the code run twice as fast',
          'To prevent test-set statistics (mean/std) from leaking into training',
          'Because StandardScaler crashes on small arrays'
        ],
        answer: 1,
        explanation: 'Fitting a scaler on the full dataset leaks test distribution info into training, giving overly optimistic accuracy.'
      }
    ]
  },
  {
    id: 'stage-3',
    number: 3,
    level: 'Intermediate',
    badgeClass: 'badge-intermediate',
    title: 'Small Neural Networks & Autograd From Scratch',
    tagline: 'Build your own backpropagation engine (Karpathy-style) and train an MLP in PyTorch.',
    scaleLabel: '1K – 500K Parameters (Small Nets)',
    estimatedHours: '8–10 hrs',
    lessons: [
      {
        id: '3-1-micro-autograd',
        title: '3.1 Build a Mini Autograd Engine & Neuron From Scratch',
        summary: 'Demystify loss.backward() by writing automatic differentiation in 45 lines of pure Python.',
        intuition:
          'PyTorch’s autograd is just a computation graph where every operation (+, *, tanh) remembers how to pass blame (gradients) backward using the Chain Rule of calculus.',
        keyFormula: 'dL/dx = (dL/dz) * (dz/dx)   (Chain Rule)',
        params: '1 – 100 scalar Value nodes',
        dataset: 'XOR / Tiny Logic Problems',
        hardware: 'Pure Python (no GPU needed)',
        archFlow: ['Forward Value Graph', 'Compute Loss', 'Zero Grads', 'Topological Reverse Pass', 'Update Data -= lr * grad'],
        filename: '05_micro_autograd.py',
        code: `import math

class Value:
    """Minimal scalar autograd engine inspired by Karpathy's micrograd."""
    def __init__(self, data, _children=(), _op=''):
        self.data = data
        self.grad = 0.0
        self._backward = lambda: None
        self._prev = set(_children)

    def __add__(self, other):
        other = other if isinstance(other, Value) else Value(other)
        out = Value(self.data + other.data, (self, other), '+')
        def _backward():
            self.grad += out.grad
            other.grad += out.grad
        out._backward = _backward
        return out

    def __mul__(self, other):
        other = other if isinstance(other, Value) else Value(other)
        out = Value(self.data * other.data, (self, other), '*')
        def _backward():
            self.grad += other.data * out.grad
            other.grad += self.data * out.grad
        out._backward = _backward
        return out

    def tanh(self):
        t = math.tanh(self.data)
        out = Value(t, (self,), 'tanh')
        def _backward():
            self.grad += (1 - t ** 2) * out.grad
        out._backward = _backward
        return out

    def backward(self):
        topo, visited = [], set()
        def build(v):
            if v not in visited:
                visited.add(v)
                for child in v._prev:
                    build(child)
                topo.append(v)
        build(self)
        self.grad = 1.0
        for v in reversed(topo):
            v._backward()

# Tiny 2-input neuron test: y = tanh(w1*x1 + w2*x2 + b)
x1, x2 = Value(2.0), Value(-1.0)
w1, w2, b = Value(0.5), Value(-1.5), Value(0.2)
out = (x1 * w1 + x2 * w2 + b).tanh()
out.backward()
print(f"out={out.data:.4f}, dw1={w1.grad:.4f}, dw2={w2.grad:.4f}")`,
        takeaways: [
          'If you understand this 45-line `Value` class, you understand the mathematical engine powering GPT-4 and Gemini.',
          'Always call `optimizer.zero_grad()` in PyTorch because gradients accumulate (`+=`) by default.'
        ]
      },
      {
        id: '3-2-pytorch-mlp',
        title: '3.2 Multi-Layer Perceptron (MLP) in PyTorch',
        summary: 'Train a real 3-layer neural network with ReLU activations and AdamW optimizer.',
        intuition:
          'A single linear layer can only draw straight lines. By stacking Linear → ReLU → Linear, a neural network folds space and learns curved, complex decision boundaries.',
        keyFormula: 'ReLU(x) = max(0, x)   |   MLP(x) = W2(ReLU(W1*x + b1)) + b2',
        params: '~109,386 parameters (784 → 128 → 64 → 10)',
        dataset: 'MNIST / Spiral Classification',
        hardware: 'CPU or Entry GPU (~5 seconds)',
        archFlow: ['Input (784)', 'Linear (128) + ReLU', 'Dropout (0.2)', 'Linear (64) + ReLU', 'Output Logits (10)'],
        filename: '06_pytorch_mlp.py',
        code: `import torch
import torch.nn as nn

class SmallMLP(nn.Module):
    def __init__(self, in_dim=20, hidden=128, num_classes=3):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(in_dim, hidden),
            nn.GELU(),
            nn.Dropout(0.1),
            nn.Linear(hidden, hidden // 2),
            nn.GELU(),
            nn.Linear(hidden // 2, num_classes),
        )

    def forward(self, x):
        return self.net(x)

model = SmallMLP()
optimizer = torch.optim.AdamW(model.parameters(), lr=3e-3, weight_decay=1e-2)
loss_fn = nn.CrossEntropyLoss()

# Synthetic classification batch
X = torch.randn(256, 20)
y = torch.randint(0, 3, (256,))

for step in range(1, 201):
    logits = model(X)
    loss = loss_fn(logits, y)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()
    if step % 50 == 0:
        acc = (logits.argmax(dim=-1) == y).float().mean()
        print(f"Step {step:3d} | Loss: {loss.item():.4f} | Acc: {acc:.2%}")`,
        takeaways: [
          'Without nonlinear activations (ReLU, GELU), stacking 100 linear layers collapses mathematically into 1 linear layer!',
          'AdamW is the default modern optimizer for neural networks because it adapts per-parameter learning rates.'
        ]
      }
    ],
    quiz: [
      {
        question: 'Why do neural networks need activation functions like ReLU or GELU between Linear layers?',
        options: [
          'To introduce non-linearity so the network can learn curved/complex patterns',
          'To reduce the file size of the saved weights',
          'To convert Python lists into NumPy arrays'
        ],
        answer: 0,
        explanation: 'A stack of linear layers without non-linear activations is algebraically equivalent to a single linear matrix.'
      }
    ]
  },
  {
    id: 'stage-4',
    number: 4,
    level: 'Intermediate',
    badgeClass: 'badge-intermediate',
    title: 'Computer Vision (CNNs / ResNets) & Sequences',
    tagline: 'Move from tabular data to images and sequences with convolutions and residual skip connections.',
    scaleLabel: '500K – 25M Parameters (Medium Models)',
    estimatedHours: '8–12 hrs',
    lessons: [
      {
        id: '4-1-cnn-resnet',
        title: '4.1 Convolutional Neural Networks & ResNet Skip Connections',
        summary: 'Learn how sliding filters detect edges, textures, and objects—and why skip connections unlocked deep networks.',
        intuition:
          'Instead of connecting every pixel to every neuron (which explodes parameters), a CNN slides a tiny 3×3 magnifying glass (kernel) across an image. Adding a ResNet skip connection (F(x) + x) creates an express highway for gradients so 100+ layer networks train smoothly.',
        keyFormula: 'Residual Block: y = F(x) + x',
        params: '~1.2M – 11M parameters (ResNet-18)',
        dataset: 'CIFAR-10 / ImageNet',
        hardware: 'Single Consumer GPU (T4 / RTX 3060)',
        archFlow: ['Image (B, 3, 32, 32)', 'Conv2d 3x3 + BatchNorm + ReLU', 'Residual Skip (F(x) + x)', 'Global Avg Pool', 'Class Logits'],
        filename: '07_mini_resnet_vision.py',
        code: `import torch
import torch.nn as nn

class ResidualBlock(nn.Module):
    def __init__(self, channels):
        super().__init__()
        self.block = nn.Sequential(
            nn.Conv2d(channels, channels, kernel_size=3, padding=1, bias=False),
            nn.BatchNorm2d(channels),
            nn.ReLU(inplace=True),
            nn.Conv2d(channels, channels, kernel_size=3, padding=1, bias=False),
            nn.BatchNorm2d(channels),
        )
        self.relu = nn.ReLU(inplace=True)

    def forward(self, x):
        # Skip connection: preserves gradient flow through deep layers
        return self.relu(self.block(x) + x)

class MiniResNet(nn.Module):
    def __init__(self, num_classes=10):
        super().__init__()
        self.stem = nn.Sequential(
            nn.Conv2d(3, 64, kernel_size=3, padding=1, bias=False),
            nn.BatchNorm2d(64),
            nn.ReLU(inplace=True),
        )
        self.res1 = ResidualBlock(64)
        self.res2 = ResidualBlock(64)
        self.head = nn.Linear(64, num_classes)

    def forward(self, x):
        x = self.stem(x)
        x = self.res2(self.res1(x))
        x = x.mean(dim=[2, 3])  # Global Average Pooling
        return self.head(x)

net = MiniResNet()
dummy_imgs = torch.randn(8, 3, 32, 32)
print("Output logits shape:", net(dummy_imgs).shape)
print("Total params:", sum(p.numel() for p in net.parameters()))`,
        takeaways: [
          'Skip connections (`x + F(x)`) are used everywhere today—not just in vision ResNets, but inside every Transformer block too!',
          'Global Average Pooling shrinks spatial dimensions cleanly without giant Dense layers.'
        ]
      }
    ],
    quiz: [
      {
        question: 'What problem did ResNet skip connections (F(x) + x) primarily solve?',
        options: [
          'Degradation & vanishing gradients in very deep neural networks',
          'Converting RGB images to grayscale',
          'Tokenizing English sentences into subwords'
        ],
        answer: 0,
        explanation: 'Identity skip connections give gradients a direct path backward, preventing accuracy collapse in deep networks.'
      }
    ]
  },
  {
    id: 'stage-5',
    number: 5,
    level: 'Advanced',
    badgeClass: 'badge-advanced',
    title: 'Transformers & Small Language Models (SLMs)',
    tagline: 'Master Self-Attention, Causal Masking, and build your own Mini-GPT in pure PyTorch.',
    scaleLabel: '1M – 125M Parameters (Mini-GPT / SLMs)',
    estimatedHours: '12–16 hrs',
    lessons: [
      {
        id: '5-1-self-attention',
        title: '5.1 Scaled Dot-Product Self-Attention Explained & Coded',
        summary: 'Understand Queries, Keys, and Values—the single mechanism that powers modern AI.',
        intuition:
          'Imagine reading "The animal didn’t cross the street because it was too tired." To know what "it" refers to, every word broadcasts a Query ("what am I looking for?"), matches against every word’s Key ("what do I represent?"), and blends their Values ("what info do I carry?").',
        keyFormula: 'Attention(Q, K, V) = softmax((Q @ K^T) / sqrt(d_k) + Mask) @ V',
        params: '4 × d_model^2 per attention layer',
        dataset: 'Token Sequences (B, T, C)',
        hardware: 'GPU recommended',
        archFlow: ['Embeddings (B,T,C)', 'Project Q, K, V', 'Scores Q@K^T / sqrt(d)', 'Causal Mask (-inf future)', 'Softmax Weights', 'Weighted Sum @ V'],
        filename: '08_causal_self_attention.py',
        code: `import math
import torch
import torch.nn as nn
import torch.nn.functional as F

class CausalSelfAttention(nn.Module):
    def __init__(self, d_model=128, n_heads=4, max_seq_len=256):
        super().__init__()
        assert d_model % n_heads == 0
        self.n_heads = n_heads
        self.head_dim = d_model // n_heads
        self.qkv = nn.Linear(d_model, 3 * d_model, bias=False)
        self.proj = nn.Linear(d_model, d_model, bias=False)
        self.register_buffer("mask", torch.tril(torch.ones(max_seq_len, max_seq_len)))

    def forward(self, x):
        B, T, C = x.shape
        q, k, v = self.qkv(x).chunk(3, dim=-1)
        # Reshape into (B, n_heads, T, head_dim)
        q = q.view(B, T, self.n_heads, self.head_dim).transpose(1, 2)
        k = k.view(B, T, self.n_heads, self.head_dim).transpose(1, 2)
        v = v.view(B, T, self.n_heads, self.head_dim).transpose(1, 2)

        scores = (q @ k.transpose(-2, -1)) / math.sqrt(self.head_dim)
        scores = scores.masked_fill(self.mask[:T, :T] == 0, float('-inf'))
        attn = F.softmax(scores, dim=-1)
        out = (attn @ v).transpose(1, 2).contiguous().view(B, T, C)
        return self.proj(out)

attn = CausalSelfAttention()
x = torch.randn(2, 16, 128)
print("Attention output shape:", attn(x).shape)`,
        takeaways: [
          'Dividing by `sqrt(head_dim)` keeps dot products from growing huge and saturating `softmax`.',
          'Causal masking (`tril`) ensures token `t` can never peek at future tokens `t+1, t+2...` during training.'
        ]
      },
      {
        id: '5-2-mini-gpt',
        title: '5.2 Build & Generate Text with a Complete Mini-GPT (SLM)',
        summary: 'Assemble Token Embeddings + Positional Embeddings + Transformer Blocks + Autoregressive Generation.',
        intuition:
          'A GPT language model is astonishingly clean: turn token IDs into vectors, pass them through N identical Transformer blocks (Pre-LayerNorm + Self-Attention + Feed-Forward MLP with skip connections), and predict the probability of the next token.',
        keyFormula: 'Next-Token Loss = CrossEntropy(Logits[:, :-1], Targets[:, 1:])',
        params: '~10M parameters (6 layers, 256 dim)',
        dataset: 'TinyShakespeare / Custom Text Corpus',
        hardware: '1x T4 / RTX GPU (~10 mins)',
        archFlow: ['Token + Pos Emb', 'N × [LN + Attention + Skip]', 'N × [LN + FFN + Skip]', 'LM Head Linear', 'Softmax Sample Next Token'],
        filename: '09_mini_gpt_from_scratch.py',
        code: `import torch
import torch.nn as nn
import torch.nn.functional as F

class TransformerBlock(nn.Module):
    def __init__(self, d_model, n_heads, max_len):
        super().__init__()
        self.ln1 = nn.LayerNorm(d_model)
        self.attn = nn.MultiheadAttention(d_model, n_heads, batch_first=True)
        self.ln2 = nn.LayerNorm(d_model)
        self.ffn = nn.Sequential(
            nn.Linear(d_model, 4 * d_model),
            nn.GELU(),
            nn.Linear(4 * d_model, d_model),
        )
        self.register_buffer("causal", torch.triu(torch.ones(max_len, max_len), diagonal=1).bool())

    def forward(self, x):
        T = x.size(1)
        h = self.ln1(x)
        attn_out, _ = self.attn(h, h, h, attn_mask=self.causal[:T, :T], need_weights=False)
        x = x + attn_out
        x = x + self.ffn(self.ln2(x))
        return x

class MiniGPT(nn.Module):
    def __init__(self, vocab_size=5000, d_model=256, n_heads=4, n_layers=6, max_len=128):
        super().__init__()
        self.tok_emb = nn.Embedding(vocab_size, d_model)
        self.pos_emb = nn.Embedding(max_len, d_model)
        self.blocks = nn.ModuleList([TransformerBlock(d_model, n_heads, max_len) for _ in range(n_layers)])
        self.ln_f = nn.LayerNorm(d_model)
        self.lm_head = nn.Linear(d_model, vocab_size, bias=False)

    def forward(self, idx, targets=None):
        B, T = idx.shape
        pos = torch.arange(T, device=idx.device)
        x = self.tok_emb(idx) + self.pos_emb(pos)
        for blk in self.blocks:
            x = blk(x)
        logits = self.lm_head(self.ln_f(x))
        loss = None
        if targets is not None:
            loss = F.cross_entropy(logits.view(-1, logits.size(-1)), targets.view(-1))
        return logits, loss

    @torch.no_grad()
    def generate(self, idx, max_new_tokens=30, temperature=0.8):
        for _ in range(max_new_tokens):
            logits, _ = self(idx[:, -128:])
            probs = F.softmax(logits[:, -1, :] / temperature, dim=-1)
            next_id = torch.multinomial(probs, num_samples=1)
            idx = torch.cat([idx, next_id], dim=1)
        return idx

gpt = MiniGPT()
prompt = torch.randint(0, 5000, (1, 8))
generated = gpt.generate(prompt, max_new_tokens=12)
print("Generated token sequence shape:", generated.shape)
print("MiniGPT parameters:", f"{sum(p.numel() for p in gpt.parameters()):,}")`,
        takeaways: [
          'This exact architecture—scaled up with RMSNorm, RoPE (rotary embeddings), and SwiGLU—is how Llama, Mistral, Qwen, and GPT models work!',
          'Temperature controls creativity: low temperature (< 0.3) is deterministic; higher (~0.8–1.0) increases diversity.'
        ]
      }
    ],
    quiz: [
      {
        question: 'Why do GPT-style decoder models use a causal (triangular) mask in self-attention?',
        options: [
          'So each token can only attend to previous tokens and not cheat by seeing future tokens',
          'To halve the memory of token embeddings',
          'To convert text into audio waveforms'
        ],
        answer: 0,
        explanation: 'Language modeling predicts the next token from past context; masking future positions enforces causal autoregressive training.'
      }
    ]
  },
  {
    id: 'stage-6',
    number: 6,
    level: 'Frontier',
    badgeClass: 'badge-frontier',
    title: 'Large Language Models (LLMs), Fine-Tuning, RAG & MoE',
    tagline: 'Scale from small models to 7B–671B+ frontier AI systems using LoRA, RAG, Chinchilla scaling, and Mixture-of-Experts.',
    scaleLabel: '1B – 671B+ Parameters (Large & Frontier AI)',
    estimatedHours: '14–20 hrs',
    lessons: [
      {
        id: '6-1-lora-finetuning',
        title: '6.1 Fine-Tuning Large Models Cheaply with LoRA / QLoRA',
        summary: 'Adapt a 7B+ open-weights LLM on a single GPU by freezing base weights and training tiny low-rank adapters.',
        intuition:
          'Fine-tuning all 7 billion parameters requires massive VRAM (>112 GB). LoRA freezes the giant base matrix W and adds two skinny matrices A and B (W + B@A). You train < 1% of the parameters while matching full fine-tuning quality!',
        keyFormula: 'h = W_0 * x + (alpha / r) * B @ A @ x   (rank r << d)',
        params: '7B frozen + ~10M–40M trainable LoRA params',
        dataset: 'Instruction / Chat JSONL (1K–50K pairs)',
        hardware: '1x 16GB–24GB GPU (with 4-bit QLoRA)',
        archFlow: ['Frozen 4-bit Base LLM', 'Inject Low-Rank A & B', 'Train Adapters Only', 'Merge Weights (Optional)', 'Deploy Specialized LLM'],
        filename: '10_lora_finetune_peft.py',
        code: `# Requires: pip install transformers peft accelerate bitsandbytes
import torch
from peft import LoraConfig, get_peft_model
from transformers import AutoModelForCausalLM, AutoTokenizer

model_id = "Qwen/Qwen2.5-1.5B-Instruct"  # Small enough to test on a single GPU/Colab!
tokenizer = AutoTokenizer.from_pretrained(model_id)
base_model = AutoModelForCausalLM.from_pretrained(
    model_id,
    torch_dtype=torch.bfloat16,
    device_map="auto",
)

# Attach LoRA adapters to attention projections (< 1% trainable params)
lora_cfg = LoraConfig(
    r=16,
    lora_alpha=32,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
    lora_dropout=0.05,
    task_type="CAUSAL_LM",
)
model = get_peft_model(base_model, lora_cfg)
model.print_trainable_parameters()`,
        takeaways: [
          'Chinchilla scaling laws show pre-training needs ~20 tokens per parameter (e.g., 140B tokens for a 7B model), while modern Llama-3 models over-train even further (15T tokens) for faster inference.',
          'QLoRA combines 4-bit NF4 quantization with LoRA so a 7B–14B LLM can be fine-tuned on a free Colab or single desktop GPU.'
        ]
      },
      {
        id: '6-2-rag-and-moe',
        title: '6.2 Production LLM Systems: RAG Vector Search & Mixture-of-Experts (MoE)',
        summary: 'Ground LLMs with real-time external knowledge (RAG) and understand sparse MoE routing used in frontier models.',
        intuition:
          'RAG gives an LLM an open-book exam: convert your PDFs/docs into embedding vectors, retrieve the top-K relevant chunks at query time, and place them in the prompt. Meanwhile, Mixture-of-Experts (MoE) scales total knowledge to hundreds of billions of parameters while activating only ~2–8 small experts per token for blazing speed.',
        keyFormula: 'MoE(x) = sum_{i in TopK} Gate_i(x) * Expert_i(x)',
        params: 'Dense 8B or Sparse 8x7B / 671B (37B active)',
        dataset: 'Custom Docs / Vector DB + Multi-Expert Routing',
        hardware: 'API / Multi-GPU Inference (vLLM / llama.cpp)',
        archFlow: ['User Query', 'Embed + Cosine Similarity', 'Top-K Context Chunks', 'Sparse MoE Router', 'Grounded Answer'],
        filename: '11_minimal_rag_and_moe.py',
        code: `import torch
import torch.nn as nn
import torch.nn.functional as F

# --- Part A: Pure-PyTorch Top-2 Mixture-of-Experts (MoE) Layer ---
class SparseMoE(nn.Module):
    def __init__(self, d_model=128, n_experts=4, top_k=2):
        super().__init__()
        self.top_k = top_k
        self.router = nn.Linear(d_model, n_experts)
        self.experts = nn.ModuleList([
            nn.Sequential(nn.Linear(d_model, 4 * d_model), nn.SiLU(), nn.Linear(4 * d_model, d_model))
            for _ in range(n_experts)
        ])

    def forward(self, x):
        # x: (B, T, D)
        probs = F.softmax(self.router(x), dim=-1)
        weights, indices = torch.topk(probs, self.top_k, dim=-1)
        weights = weights / weights.sum(dim=-1, keepdim=True)  # renormalize

        out = torch.zeros_like(x)
        for k in range(self.top_k):
            expert_idx = indices[..., k]
            w = weights[..., k].unsqueeze(-1)
            for e_id, expert in enumerate(self.experts):
                mask = (expert_idx == e_id)
                if mask.any():
                    out[mask] += w[mask] * expert(x[mask])
        return out

moe = SparseMoE()
tokens = torch.randn(2, 10, 128)
print("Sparse MoE output shape:", moe(tokens).shape)`,
        takeaways: [
          'Use **Prompting + RAG** first before fine-tuning when your goal is injecting fresh or private facts.',
          'Use **LoRA Fine-Tuning** when your goal is teaching a specific style, tool-calling format, or specialized domain reasoning.',
          'Post-training with **RL (GRPO / PPO / DPO)**—as highlighted in DeepSeek-R1—teaches LLMs multi-step verification and chain-of-thought reasoning.'
        ]
      }
    ],
    quiz: [
      {
        question: 'Why does Mixture-of-Experts (MoE) allow a 671B-parameter model to run much faster than a 671B dense model?',
        options: [
          'A router activates only a small subset of expert FFNs per token instead of the whole network',
          'It deletes 90% of the training dataset before training',
          'It replaces matrix multiplication with string matching'
        ],
        answer: 0,
        explanation: 'Sparse MoE routes each token to only Top-K experts (e.g., 2 out of 8 or 8 out of 256), keeping FLOPs per token low while retaining massive capacity.'
      }
    ]
  }
];

export const MODEL_SCALE_LADDER = [
  {
    tier: 'Micro (Toy)',
    architecture: 'Linear / Logistic Regression',
    params: '2 – 1,000',
    dataNeeded: '50 – 5K rows',
    hardware: 'CPU (< 1 sec)',
    useCase: 'Pricing curves, baseline tabular predictions, learning gradients'
  },
  {
    tier: 'Classical ML',
    architecture: 'Random Forest / XGBoost',
    params: '10K – 500K nodes',
    dataNeeded: '1K – 1M rows',
    hardware: 'CPU (seconds)',
    useCase: 'Fraud detection, churn, medical & financial spreadsheets'
  },
  {
    tier: 'Small Deep Net',
    architecture: 'MLP / Mini-CNN / ResNet-18',
    params: '100K – 25M',
    dataNeeded: '10K – 1M samples',
    hardware: '1x Entry GPU / Colab',
    useCase: 'Image classification, custom vision inspection, embeddings'
  },
  {
    tier: 'Small Language Model (SLM)',
    architecture: 'Mini-GPT / Qwen-1.5B / Llama-3.2-3B',
    params: '10M – 3B',
    dataNeeded: '10M – 1T tokens',
    hardware: '1x 16–24GB GPU (LoRA/Inference)',
    useCase: 'On-device AI, fast domain assistants, edge RAG'
  },
  {
    tier: 'Large / Frontier Model',
    architecture: 'Dense 70B+ & Sparse MoE (DeepSeek-V3/R1, Frontier)',
    params: '70B – 671B+',
    dataNeeded: '10T+ tokens + RL',
    hardware: 'Multi-node H100/B200 clusters (or API)',
    useCase: 'Complex coding, PhD-level reasoning, multimodal agents'
  }
];
