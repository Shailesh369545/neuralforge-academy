import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sparkles, Sliders, Eye } from 'lucide-react';

const PRESET_POINTS = {
  linear: [
    { x: 0.12, y: 0.18 },
    { x: 0.25, y: 0.31 },
    { x: 0.38, y: 0.42 },
    { x: 0.52, y: 0.55 },
    { x: 0.67, y: 0.69 },
    { x: 0.81, y: 0.84 },
    { x: 0.9, y: 0.89 }
  ],
  curved: [
    { x: 0.1, y: 0.75 },
    { x: 0.25, y: 0.38 },
    { x: 0.42, y: 0.2 },
    { x: 0.58, y: 0.22 },
    { x: 0.75, y: 0.48 },
    { x: 0.9, y: 0.85 }
  ]
};

function GradientDescentLab() {
  const canvasRef = useRef(null);
  const [points, setPoints] = useState(PRESET_POINTS.linear);
  const [degree, setDegree] = useState(1);
  const [lr, setLr] = useState(0.15);
  const [running, setRunning] = useState(true);
  const [epoch, setEpoch] = useState(0);
  const weightsRef = useRef([0, 0, 0]);
  const [weightsView, setWeightsView] = useState([0, 0, 0]);
  const [loss, setLoss] = useState(0);

  const predict = (x, w, deg) => {
    let val = w[0] + w[1] * x;
    if (deg >= 2) val += w[2] * x * x;
    return val;
  };

  const resetWeights = (newPoints = points, newDeg = degree) => {
    weightsRef.current = [0.2, 0.1, 0];
    setWeightsView([0.2, 0.1, 0]);
    setEpoch(0);
    const mse =
      newPoints.reduce((acc, p) => {
        const diff = predict(p.x, weightsRef.current, newDeg) - p.y;
        return acc + diff * diff;
      }, 0) / Math.max(1, newPoints.length);
    setLoss(mse);
  };

  useEffect(() => {
    if (!running || points.length === 0) return;
    const timer = setInterval(() => {
      const w = [...weightsRef.current];
      const n = points.length;
      let d0 = 0;
      let d1 = 0;
      let d2 = 0;
      let mse = 0;

      for (const p of points) {
        const yHat = predict(p.x, w, degree);
        const err = yHat - p.y;
        mse += err * err;
        d0 += (2 / n) * err;
        d1 += (2 / n) * err * p.x;
        if (degree >= 2) d2 += (2 / n) * err * p.x * p.x;
      }

      w[0] -= lr * d0;
      w[1] -= lr * d1;
      if (degree >= 2) w[2] -= lr * d2;

      weightsRef.current = w;
      setWeightsView(w);
      setLoss(mse / n);
      setEpoch((e) => e + 1);
    }, 45);

    return () => clearInterval(timer);
  }, [running, points, lr, degree]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    ctx.clearRect(0, 0, W, H);

    // Subtle grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 10; i++) {
      const gx = (W / 10) * i;
      const gy = (H / 10) * i;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
      ctx.stroke();
    }

    // Residual error lines
    ctx.strokeStyle = 'rgba(251, 113, 133, 0.45)';
    ctx.lineWidth = 1.5;
    for (const p of points) {
      const px = p.x * W;
      const py = (1 - p.y) * H;
      const predY = (1 - predict(p.x, weightsView, degree)) * H;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px, predY);
      ctx.stroke();
    }

    // Model curve
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const x = i / 100;
      const y = predict(x, weightsView, degree);
      const cx = x * W;
      const cy = (1 - y) * H;
      if (i === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    }
    ctx.stroke();

    // Data points
    for (const p of points) {
      const px = p.x * W;
      const py = (1 - p.y) * H;
      ctx.fillStyle = '#a78bfa';
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }, [points, weightsView, degree]);

  const handleCanvasClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(0.97, Math.max(0.03, (e.clientX - rect.left) / rect.width));
    const y = Math.min(0.97, Math.max(0.03, 1 - (e.clientY - rect.top) / rect.height));
    setPoints((prev) => [...prev, { x, y }]);
  };

  return (
    <div className="card">
      <div className="section-header" style={{ marginBottom: '0.8rem' }}>
        <div>
          <span className="badge badge-beginner">Lab 1 • Live Training</span>
          <h3 style={{ marginTop: '0.45rem' }}>Gradient Descent & Curve Fitting Simulator</h3>
          <p className="section-subtitle">
            Click anywhere on the dark chart to add training points and watch the model learn in real time.
          </p>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'center' }}>
        <div>
          <canvas
            ref={canvasRef}
            width={560}
            height={320}
            onClick={handleCanvasClick}
            className="lab-canvas"
            style={{ cursor: 'crosshair' }}
          />
          <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn-primary" onClick={() => setRunning((r) => !r)}>
              {running ? <Pause size={15} /> : <Play size={15} />}
              {running ? 'Pause Training' : 'Resume Training'}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => resetWeights(points, degree)}
            >
              <RotateCcw size={15} /> Reset Weights
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setDegree(1);
                setPoints(PRESET_POINTS.linear);
                resetWeights(PRESET_POINTS.linear, 1);
              }}
            >
              Linear Preset
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setDegree(2);
                setPoints(PRESET_POINTS.curved);
                resetWeights(PRESET_POINTS.curved, 2);
              }}
            >
              Curved Preset (Deg 2)
            </button>
          </div>
        </div>

        <div>
          <div className="stats-row" style={{ marginBottom: '1rem' }}>
            <div className="stat-card">
              <div className="stat-value" style={{ color: '#38bdf8' }}>{epoch}</div>
              <div className="stat-label">Training Epochs</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ color: '#34d399' }}>{loss.toFixed(4)}</div>
              <div className="stat-label">MSE Loss (Error)</div>
            </div>
          </div>

          <div className="slider-row">
            <div className="slider-label">
              <span>Learning Rate (η)</span>
              <strong>{lr.toFixed(2)}</strong>
            </div>
            <input
              type="range"
              min="0.01"
              max="0.6"
              step="0.01"
              value={lr}
              onChange={(e) => setLr(Number(e.target.value))}
            />
          </div>

          <div className="slider-row">
            <div className="slider-label">
              <span>Model Complexity (Polynomial Degree)</span>
              <strong>{degree === 1 ? 'Degree 1 (Straight Line)' : 'Degree 2 (Parabola)'}</strong>
            </div>
            <div className="chip-group">
              <button
                type="button"
                className={`chip ${degree === 1 ? 'active' : ''}`}
                onClick={() => {
                  setDegree(1);
                  resetWeights(points, 1);
                }}
              >
                Degree 1 (2 params)
              </button>
              <button
                type="button"
                className={`chip ${degree === 2 ? 'active' : ''}`}
                onClick={() => {
                  setDegree(2);
                  resetWeights(points, 2);
                }}
              >
                Degree 2 (3 params)
              </button>
            </div>
          </div>

          <div className="stat-card" style={{ marginTop: '0.8rem', fontSize: '0.84rem' }}>
            <strong style={{ color: '#a78bfa' }}>Learned Equation:</strong>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', marginTop: '0.35rem' }}>
              y = {weightsView[0].toFixed(2)} + {weightsView[1].toFixed(2)}x
              {degree >= 2 ? ` + ${weightsView[2].toFixed(2)}x²` : ''}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NeuronActivationLab() {
  const [x1, setX1] = useState(1.2);
  const [x2, setX2] = useState(-0.6);
  const [w1, setW1] = useState(0.9);
  const [w2, setW2] = useState(0.5);
  const [bias, setBias] = useState(0.1);
  const [act, setAct] = useState('ReLU');

  const z = x1 * w1 + x2 * w2 + bias;

  const activate = (val, kind) => {
    if (kind === 'ReLU') return Math.max(0, val);
    if (kind === 'Sigmoid') return 1 / (1 + Math.exp(-val));
    if (kind === 'Tanh') return Math.tanh(val);
    // GELU approximation
    return 0.5 * val * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (val + 0.044715 * val ** 3)));
  };

  const output = activate(z, act);

  return (
    <div className="card">
      <div className="section-header" style={{ marginBottom: '0.8rem' }}>
        <div>
          <span className="badge badge-intermediate">Lab 2 • Neural Building Block</span>
          <h3 style={{ marginTop: '0.45rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Sliders size={18} color="#a78bfa" /> Interactive Artificial Neuron & Activations
          </h3>
          <p className="section-subtitle">
            Adjust inputs, weights, bias, and activation function to see how a single neuron fires.
          </p>
        </div>
      </div>

      <div className="grid-2">
        <div>
          <div className="slider-row">
            <div className="slider-label"><span>Input x₁</span><strong>{x1.toFixed(2)}</strong></div>
            <input type="range" min="-2" max="2" step="0.1" value={x1} onChange={(e) => setX1(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <div className="slider-label"><span>Weight w₁</span><strong>{w1.toFixed(2)}</strong></div>
            <input type="range" min="-2" max="2" step="0.1" value={w1} onChange={(e) => setW1(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <div className="slider-label"><span>Input x₂</span><strong>{x2.toFixed(2)}</strong></div>
            <input type="range" min="-2" max="2" step="0.1" value={x2} onChange={(e) => setX2(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <div className="slider-label"><span>Weight w₂</span><strong>{w2.toFixed(2)}</strong></div>
            <input type="range" min="-2" max="2" step="0.1" value={w2} onChange={(e) => setW2(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <div className="slider-label"><span>Bias b</span><strong>{bias.toFixed(2)}</strong></div>
            <input type="range" min="-2" max="2" step="0.1" value={bias} onChange={(e) => setBias(Number(e.target.value))} />
          </div>
        </div>

        <div>
          <div style={{ marginBottom: '0.9rem' }}>
            <div className="slider-label" style={{ marginBottom: '0.45rem' }}>
              <span>Activation Function</span>
            </div>
            <div className="chip-group">
              {['ReLU', 'GELU', 'Sigmoid', 'Tanh'].map((fn) => (
                <button
                  key={fn}
                  type="button"
                  className={`chip ${act === fn ? 'active' : ''}`}
                  onClick={() => setAct(fn)}
                >
                  {fn}
                </button>
              ))}
            </div>
          </div>

          <div className="stat-card" style={{ marginBottom: '0.85rem' }}>
            <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>Step 1: Weighted Sum (Linear)</div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', marginTop: '0.3rem', fontSize: '0.88rem' }}>
              z = ({x1.toFixed(1)}×{w1.toFixed(1)}) + ({x2.toFixed(1)}×{w2.toFixed(1)}) + {bias.toFixed(1)} ={' '}
              <strong style={{ color: '#38bdf8' }}>{z.toFixed(3)}</strong>
            </div>
          </div>

          <div className="stat-card" style={{ borderColor: 'rgba(52, 211, 153, 0.35)' }}>
            <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>Step 2: Non-Linear Activation ({act})</div>
            <div className="stat-value" style={{ color: '#34d399', marginTop: '0.25rem' }}>
              y = {output.toFixed(4)}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.35rem' }}>
              {act === 'ReLU' && 'Outputs 0 when negative, linear when positive. Fast and avoids vanishing gradients.'}
              {act === 'GELU' && 'Smooth modern activation used in GPT, BERT, and Transformers.'}
              {act === 'Sigmoid' && 'Squashes any number into (0, 1) — great for binary probabilities.'}
              {act === 'Tanh' && 'Centers outputs in (-1, 1), useful in classic RNN gates.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const SAMPLE_SENTENCES = [
  'The robot picked up the cup because it was heavy',
  'Transformers attend to relevant tokens in parallel',
  'Small models scale into large language models'
];

function SelfAttentionLab() {
  const [sentence, setSentence] = useState(SAMPLE_SENTENCES[0]);
  const tokens = useMemo(
    () =>
      sentence
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 14),
    [sentence]
  );
  const [selectedIdx, setSelectedIdx] = useState(Math.max(0, tokens.length - 1));
  const safeIdx = Math.min(selectedIdx, Math.max(0, tokens.length - 1));

  // Deterministic educational attention heuristic showing causal + semantic affinity
  const weights = useMemo(() => {
    if (tokens.length === 0) return [];
    const target = tokens[safeIdx].toLowerCase();
    const raw = tokens.slice(0, safeIdx + 1).map((tok, i) => {
      const lower = tok.toLowerCase();
      let score = 0.6 + (i / (safeIdx + 1)) * 0.5;
      if (i === safeIdx) score += 1.4;
      if ((target === 'it' || target === 'heavy') && (lower === 'cup' || lower === 'robot')) score += 2.1;
      if ((target === 'parallel' || target === 'attend') && lower === 'transformers') score += 1.8;
      if ((target === 'models' || target === 'large') && (lower === 'small' || lower === 'language')) score += 1.7;
      if (lower.length > 4) score += 0.35;
      return Math.exp(score);
    });
    const sum = raw.reduce((a, b) => a + b, 0);
    return raw.map((v) => v / sum);
  }, [tokens, safeIdx]);

  return (
    <div className="card">
      <div className="section-header" style={{ marginBottom: '0.8rem' }}>
        <div>
          <span className="badge badge-advanced">Lab 3 • Transformer Intuition</span>
          <h3 style={{ marginTop: '0.45rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Eye size={18} color="#38bdf8" /> Causal Self-Attention Explorer
          </h3>
          <p className="section-subtitle">
            Click any token to see how a causal LLM attends only to itself and earlier words (future tokens are masked).
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
        <input
          type="text"
          className="text-input"
          style={{ flex: '1 1 280px' }}
          value={sentence}
          onChange={(e) => setSentence(e.target.value)}
          placeholder="Type any short sentence..."
        />
        {SAMPLE_SENTENCES.map((s, idx) => (
          <button
            key={s}
            type="button"
            className="chip"
            onClick={() => {
              setSentence(s);
              setSelectedIdx(s.split(/\s+/).length - 1);
            }}
          >
            Preset {idx + 1}
          </button>
        ))}
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: '0.5rem' }}>
          Click a query token:
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          {tokens.map((tok, idx) => {
            const isSelected = idx === safeIdx;
            const isMasked = idx > safeIdx;
            const w = !isMasked ? weights[idx] || 0 : 0;
            return (
              <button
                key={`${tok}-${idx}`}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                style={{
                  padding: '0.48rem 0.8rem',
                  borderRadius: '10px',
                  border: isSelected ? '1px solid #38bdf8' : '1px solid rgba(148,163,184,0.2)',
                  background: isMasked
                    ? 'rgba(15, 23, 42, 0.45)'
                    : `rgba(56, 189, 248, ${0.1 + w * 0.65})`,
                  color: isMasked ? '#475569' : '#f8fafc',
                  fontWeight: isSelected ? 700 : 500,
                  fontSize: '0.88rem'
                }}
              >
                {tok} {!isMasked && <span style={{ fontSize: '0.72rem', opacity: 0.85 }}>({Math.round(w * 100)}%)</span>}
                {isMasked && <span style={{ fontSize: '0.7rem' }}> (masked)</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="stat-card">
        <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
          <Sparkles size={14} style={{ verticalAlign: 'middle', marginRight: 6, color: '#fbbf24' }} />
          Why future tokens show <strong>(masked)</strong>: During GPT pre-training, token #{safeIdx + 1} (
          <code>{tokens[safeIdx]}</code>) cannot peek at future tokens so it genuinely learns to predict what comes next.
        </div>
      </div>
    </div>
  );
}

export default function InteractiveLabs() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <h2 className="section-title">Interactive AI/ML Browser Labs</h2>
          <p className="section-subtitle">
            Experiment directly in your browser—no GPU or setup required. Watch math, neurons, and attention work live.
          </p>
        </div>
      </div>
      <GradientDescentLab />
      <NeuronActivationLab />
      <SelfAttentionLab />
    </div>
  );
}
