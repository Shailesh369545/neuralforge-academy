import { useEffect, useMemo, useState } from 'react';
import {
  BrainCircuit,
  Code2,
  Compass,
  FlaskConical,
  Library,
  Layers,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Rocket
} from 'lucide-react';
import { CURRICULUM_STAGES } from './data/curriculum';
import { INTERNET_RESOURCES } from './data/resources';
import CurriculumView from './components/CurriculumView';
import InteractiveLabs from './components/InteractiveLabs';
import ResourceLibrary from './components/ResourceLibrary';
import ScaleAndGlossaryView from './components/ScaleAndGlossaryView';

const STORAGE_KEYS = {
  completed: 'neuralforge_completed_lessons_v1',
  saved: 'neuralforge_saved_resources_v1',
  custom: 'neuralforge_custom_resources_v1'
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedStageId, setSelectedStageId] = useState('stage-1');

  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.completed) || '[]');
    } catch {
      return [];
    }
  });

  const [savedIds, setSavedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.saved) || '["book-d2l","course-karpathy","art-illustrated-transformer"]');
    } catch {
      return ['book-d2l', 'course-karpathy'];
    }
  });

  const [customResources, setCustomResources] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.custom) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.completed, JSON.stringify(completedLessons));
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.custom, JSON.stringify(customResources));
  }, [customResources]);

  const totalLessons = useMemo(
    () => CURRICULUM_STAGES.reduce((sum, s) => sum + s.lessons.length, 0),
    []
  );

  const progressPct = Math.round((completedLessons.length / Math.max(1, totalLessons)) * 100);

  const toggleLesson = (id) => {
    setCompletedLessons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSaveResource = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addCustomResource = (item) => {
    setCustomResources((prev) => [item, ...prev]);
    setSavedIds((prev) => [item.id, ...prev]);
  };

  const removeCustomResource = (id) => {
    setCustomResources((prev) => prev.filter((item) => item.id !== id));
    setSavedIds((prev) => prev.filter((item) => item !== id));
  };

  const jumpToStage = (stageId) => {
    setSelectedStageId(stageId);
    setActiveTab('curriculum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <button type="button" className="brand" onClick={() => setActiveTab('home')}>
            <div className="brand-icon">
              <BrainCircuit size={22} />
            </div>
            <div>
              <div className="brand-title">NeuralForge Academy</div>
              <div className="brand-sub">Small Models to Frontier LLMs</div>
            </div>
          </button>

          <nav className="nav-tabs" aria-label="Primary Navigation">
            <button
              type="button"
              className={`nav-btn ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => setActiveTab('home')}
            >
              <Compass size={16} /> Roadmap
            </button>
            <button
              type="button"
              className={`nav-btn ${activeTab === 'curriculum' ? 'active' : ''}`}
              onClick={() => setActiveTab('curriculum')}
            >
              <Code2 size={16} /> Curriculum & Code
            </button>
            <button
              type="button"
              className={`nav-btn ${activeTab === 'labs' ? 'active' : ''}`}
              onClick={() => setActiveTab('labs')}
            >
              <FlaskConical size={16} /> Interactive Labs
            </button>
            <button
              type="button"
              className={`nav-btn ${activeTab === 'resources' ? 'active' : ''}`}
              onClick={() => setActiveTab('resources')}
            >
              <Library size={16} /> Internet Vault
            </button>
            <button
              type="button"
              className={`nav-btn ${activeTab === 'scale' ? 'active' : ''}`}
              onClick={() => setActiveTab('scale')}
            >
              <Layers size={16} /> Scale & Glossary
            </button>
          </nav>

          <div className="progress-pill" title="Your completed curriculum lessons">
            <span>
              {completedLessons.length}/{totalLessons} Lessons
            </span>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
            <strong>{progressPct}%</strong>
          </div>
        </div>
      </header>

      <main className="main-container">
        {activeTab === 'home' && (
          <div>
            {/* Hero */}
            <section className="hero-panel">
              <div className="hero-badge">
                <Sparkles size={14} /> Complete AI & Machine Learning Path • Plain English + Real Code
              </div>
              <h1 className="hero-title">
                Learn AI & ML from <span className="gradient-text">First Principles</span> to{' '}
                <span className="gradient-text">Large Language Models</span>
              </h1>
              <p className="hero-desc">
                Welcome to <strong>NeuralForge Academy</strong>—your unified studio to understand AI effortlessly,
                experiment live in the browser, build models from 2 parameters up to GPT & Mixture-of-Experts with
                clean Python/PyTorch code, and explore the internet’s best free books, papers, tutorials, and websites.
              </p>

              <div className="hero-actions">
                <button type="button" className="btn-primary" onClick={() => jumpToStage('stage-1')}>
                  <Rocket size={16} /> Start From Zero (Stage 1)
                </button>
                <button type="button" className="btn-secondary" onClick={() => setActiveTab('labs')}>
                  <FlaskConical size={16} /> Try Live AI Labs
                </button>
                <button type="button" className="btn-secondary" onClick={() => setActiveTab('resources')}>
                  <Library size={16} /> Browse {INTERNET_RESOURCES.length}+ Internet Resources
                </button>
              </div>

              <div className="stats-row">
                <div className="stat-card">
                  <div className="stat-value">6 Stages</div>
                  <div className="stat-label">Basic Math → Frontier LLMs</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{totalLessons} Models</div>
                  <div className="stat-label">Step-by-Step Python & PyTorch Code</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">3 Live Labs</div>
                  <div className="stat-label">Gradient Descent, Neuron & Attention</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{INTERNET_RESOURCES.length + customResources.length}+ Links</div>
                  <div className="stat-label">Verified Books, Papers & Courses</div>
                </div>
              </div>
            </section>

            {/* Quick Tracks */}
            <section style={{ marginBottom: '2.2rem' }}>
              <div className="section-header">
                <div>
                  <h2 className="section-title">Pick Your Starting Track</h2>
                  <p className="section-subtitle">Jump straight into the level that matches your background today.</p>
                </div>
              </div>

              <div className="grid-3">
                <div className="card interactive">
                  <span className="badge badge-beginner">Track A • Complete Beginner</span>
                  <h3 style={{ marginTop: '0.65rem', marginBottom: '0.4rem' }}>Zero to First ML Model</h3>
                  <p style={{ color: '#94a3b8', fontSize: '0.9rem', margin: '0 0 1rem' }}>
                    Start with visual intuition, simple slopes, NumPy matrices, and Random Forests—no advanced calculus needed.
                  </p>
                  <button type="button" className="btn-secondary" onClick={() => jumpToStage('stage-1')}>
                    Begin Stage 1 <ArrowRight size={14} />
                  </button>
                </div>

                <div className="card interactive">
                  <span className="badge badge-intermediate">Track B • Deep Learning Builder</span>
                  <h3 style={{ marginTop: '0.65rem', marginBottom: '0.4rem' }}>Autograd, MLPs & ResNets</h3>
                  <p style={{ color: '#94a3b8', fontSize: '0.9rem', margin: '0 0 1rem' }}>
                    Code a mini-autograd engine from scratch, train PyTorch MLPs, and build image-classifying ResNets.
                  </p>
                  <button type="button" className="btn-secondary" onClick={() => jumpToStage('stage-3')}>
                    Jump to Stage 3 <ArrowRight size={14} />
                  </button>
                </div>

                <div className="card interactive">
                  <span className="badge badge-frontier">Track C • LLMs & Frontier AI</span>
                  <h3 style={{ marginTop: '0.65rem', marginBottom: '0.4rem' }}>Mini-GPT, LoRA, RAG & MoE</h3>
                  <p style={{ color: '#94a3b8', fontSize: '0.9rem', margin: '0 0 1rem' }}>
                    Implement Causal Self-Attention, assemble a Mini-GPT, fine-tune 7B+ LLMs with LoRA, and route Sparse MoE.
                  </p>
                  <button type="button" className="btn-secondary" onClick={() => jumpToStage('stage-5')}>
                    Jump to Transformers <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </section>

            {/* Full 6-Stage Roadmap */}
            <section>
              <div className="section-header">
                <div>
                  <h2 className="section-title">Complete 6-Stage AI/ML Mastery Roadmap</h2>
                  <p className="section-subtitle">
                    Follow every stage in order to progress cleanly from tiny 2-parameter models to large-scale AI systems.
                  </p>
                </div>
              </div>

              <div className="grid-2">
                {CURRICULUM_STAGES.map((stage) => {
                  const doneCount = stage.lessons.filter((l) => completedLessons.includes(l.id)).length;
                  const allDone = doneCount === stage.lessons.length;
                  return (
                    <div key={stage.id} className="card interactive">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.55rem' }}>
                        <span className={`badge ${stage.badgeClass}`}>
                          Stage {stage.number} • {stage.level}
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', color: allDone ? '#34d399' : '#94a3b8' }}>
                          {allDone && <CheckCircle2 size={14} />}
                          {doneCount}/{stage.lessons.length} lessons
                        </span>
                      </div>
                      <h3 style={{ fontSize: '1.15rem', marginBottom: '0.35rem' }}>{stage.title}</h3>
                      <p style={{ color: '#94a3b8', fontSize: '0.89rem', margin: '0 0 0.85rem' }}>{stage.tagline}</p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
                        <span style={{ fontSize: '0.78rem', color: '#38bdf8', fontFamily: 'JetBrains Mono, monospace' }}>
                          {stage.scaleLabel}
                        </span>
                        <button type="button" className="btn-secondary" style={{ padding: '0.45rem 0.85rem', fontSize: '0.83rem' }} onClick={() => jumpToStage(stage.id)}>
                          Open Stage <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'curriculum' && (
          <CurriculumView
            completedLessons={completedLessons}
            onToggleLesson={toggleLesson}
            selectedStageId={selectedStageId}
            setSelectedStageId={setSelectedStageId}
          />
        )}

        {activeTab === 'labs' && <InteractiveLabs />}

        {activeTab === 'resources' && (
          <ResourceLibrary
            savedIds={savedIds}
            onToggleSave={toggleSaveResource}
            customResources={customResources}
            onAddCustom={addCustomResource}
            onRemoveCustom={removeCustomResource}
          />
        )}

        {activeTab === 'scale' && <ScaleAndGlossaryView />}
      </main>

      <footer className="footer">
        <strong>NeuralForge Academy</strong> — Learn AI & ML from small math models to frontier LLMs with interactive labs,
        runnable Python/PyTorch code, and curated open-access books, papers, tutorials, and websites.
      </footer>
    </div>
  );
}
