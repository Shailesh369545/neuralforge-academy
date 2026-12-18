import { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Cpu,
  Database,
  Layers,
  Lightbulb,
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import { CURRICULUM_STAGES } from '../data/curriculum';
import CodeBlock from './CodeBlock';

export default function CurriculumView({ completedLessons, onToggleLesson, selectedStageId, setSelectedStageId }) {
  const activeStage = CURRICULUM_STAGES.find((s) => s.id === selectedStageId) || CURRICULUM_STAGES[0];
  const [selectedLessonIdx, setSelectedLessonIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});

  const safeLessonIdx = Math.min(selectedLessonIdx, activeStage.lessons.length - 1);
  const lesson = activeStage.lessons[safeLessonIdx];
  const isDone = completedLessons.includes(lesson.id);

  const handleSelectStage = (stageId) => {
    setSelectedStageId(stageId);
    setSelectedLessonIdx(0);
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Zero-to-Frontier AI/ML Curriculum & Model Code</h2>
          <p className="section-subtitle">
            Step through all 6 stages—from a 2-parameter line fitter to building Mini-GPT, LoRA fine-tuning, and Sparse MoE.
          </p>
        </div>
      </div>

      <div className="curriculum-layout">
        {/* Stage Sidebar */}
        <aside className="stage-sidebar">
          {CURRICULUM_STAGES.map((stage) => {
            const doneCount = stage.lessons.filter((l) => completedLessons.includes(l.id)).length;
            const active = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                className={`stage-item ${active ? 'active' : ''}`}
                onClick={() => handleSelectStage(stage.id)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <span className={`badge ${stage.badgeClass}`}>
                    Stage {stage.number} • {stage.level}
                  </span>
                  <span style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
                    {doneCount}/{stage.lessons.length} done
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>{stage.title}</div>
                <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{stage.scaleLabel}</div>
              </button>
            );
          })}
        </aside>

        {/* Lesson Content */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Stage Banner + Lesson Tabs */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.85rem' }}>
              <div>
                <span className={`badge ${activeStage.badgeClass}`}>
                  Stage {activeStage.number} • {activeStage.level} • ~{activeStage.estimatedHours}
                </span>
                <h3 style={{ fontSize: '1.38rem', marginTop: '0.45rem' }}>{activeStage.title}</h3>
                <p style={{ margin: '0.3rem 0 0', color: '#94a3b8', fontSize: '0.92rem' }}>{activeStage.tagline}</p>
              </div>
            </div>

            <div className="chip-group">
              {activeStage.lessons.map((l, idx) => {
                const done = completedLessons.includes(l.id);
                return (
                  <button
                    key={l.id}
                    type="button"
                    className={`chip ${idx === safeLessonIdx ? 'active' : ''}`}
                    onClick={() => setSelectedLessonIdx(idx)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                  >
                    {done ? <CheckCircle2 size={14} color="#34d399" /> : <Circle size={14} />}
                    {l.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Lesson Detail */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
              <div>
                <h3 style={{ fontSize: '1.28rem' }}>{lesson.title}</h3>
                <p style={{ color: '#94a3b8', margin: '0.35rem 0 0' }}>{lesson.summary}</p>
              </div>
              <button
                type="button"
                className={isDone ? 'btn-secondary' : 'btn-primary'}
                onClick={() => onToggleLesson(lesson.id)}
              >
                {isDone ? <CheckCircle2 size={16} color="#34d399" /> : <Circle size={16} />}
                {isDone ? 'Completed' : 'Mark Complete'}
              </button>
            </div>

            {/* Plain-English Intuition */}
            <div
              style={{
                marginTop: '1.1rem',
                padding: '1rem 1.15rem',
                borderRadius: '14px',
                background: 'rgba(56, 189, 248, 0.08)',
                border: '1px solid rgba(56, 189, 248, 0.24)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#38bdf8', fontWeight: 700, fontSize: '0.88rem', marginBottom: '0.35rem' }}>
                <Lightbulb size={16} /> Easy Intuition (Plain English)
              </div>
              <p style={{ margin: 0, fontSize: '0.93rem', color: '#e2e8f0' }}>{lesson.intuition}</p>
              <div
                style={{
                  marginTop: '0.65rem',
                  padding: '0.45rem 0.75rem',
                  borderRadius: '8px',
                  background: 'rgba(7, 11, 20, 0.65)',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.82rem',
                  color: '#a78bfa'
                }}
              >
                Key Formula: {lesson.keyFormula}
              </div>
            </div>

            {/* Model Scale Metadata */}
            <div className="stats-row" style={{ marginTop: '1rem' }}>
              <div className="stat-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#38bdf8', fontSize: '0.78rem', fontWeight: 600 }}>
                  <Layers size={14} /> Model Size
                </div>
                <div style={{ fontSize: '0.92rem', fontWeight: 600, marginTop: '0.25rem' }}>{lesson.params}</div>
              </div>
              <div className="stat-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#a78bfa', fontSize: '0.78rem', fontWeight: 600 }}>
                  <Database size={14} /> Dataset
                </div>
                <div style={{ fontSize: '0.92rem', fontWeight: 600, marginTop: '0.25rem' }}>{lesson.dataset}</div>
              </div>
              <div className="stat-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#34d399', fontSize: '0.78rem', fontWeight: 600 }}>
                  <Cpu size={14} /> Hardware Needed
                </div>
                <div style={{ fontSize: '0.92rem', fontWeight: 600, marginTop: '0.25rem' }}>{lesson.hardware}</div>
              </div>
            </div>

            {/* Architecture Flow */}
            <div style={{ marginTop: '1.1rem' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#94a3b8' }}>Architecture Pipeline:</div>
              <div className="arch-flow">
                {lesson.archFlow.map((node, i) => (
                  <span key={node} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="arch-node">{node}</span>
                    {i < lesson.archFlow.length - 1 && <ArrowRight size={14} className="arch-arrow" />}
                  </span>
                ))}
              </div>
            </div>

            {/* Code */}
            <CodeBlock filename={lesson.filename} code={lesson.code} />

            {/* Takeaways */}
            <div>
              <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#e2e8f0', marginBottom: '0.45rem' }}>
                Key Engineering Takeaways
              </div>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', color: '#94a3b8', fontSize: '0.9rem' }}>
                {lesson.takeaways.map((t) => (
                  <li key={t} style={{ marginBottom: '0.35rem' }}>{t}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Stage Quick Check Quiz */}
          {activeStage.quiz && activeStage.quiz.length > 0 && (
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
                <HelpCircle size={18} color="#fbbf24" />
                <h4 style={{ fontSize: '1.08rem' }}>Stage {activeStage.number} Knowledge Check</h4>
              </div>
              {activeStage.quiz.map((q, qIdx) => {
                const key = `${activeStage.id}-${qIdx}`;
                const chosen = quizAnswers[key];
                const answered = chosen !== undefined;
                const correct = chosen === q.answer;
                return (
                  <div key={key} style={{ marginBottom: '1rem' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.94rem', marginBottom: '0.55rem' }}>
                      {qIdx + 1}. {q.question}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                      {q.options.map((opt, oIdx) => {
                        const isThis = chosen === oIdx;
                        let borderColor = 'var(--border-subtle)';
                        let bg = 'var(--bg-secondary)';
                        if (answered && oIdx === q.answer) {
                          borderColor = '#34d399';
                          bg = 'rgba(52, 211, 153, 0.12)';
                        } else if (isThis && !correct) {
                          borderColor = '#fb7185';
                          bg = 'rgba(251, 113, 133, 0.12)';
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setQuizAnswers((prev) => ({ ...prev, [key]: oIdx }))}
                            style={{
                              textAlign: 'left',
                              padding: '0.6rem 0.9rem',
                              borderRadius: '10px',
                              border: `1px solid ${borderColor}`,
                              background: bg,
                              color: '#f1f5f9',
                              fontSize: '0.88rem'
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div
                        style={{
                          marginTop: '0.5rem',
                          fontSize: '0.84rem',
                          color: correct ? '#34d399' : '#fbbf24'
                        }}
                      >
                        {correct ? 'Correct! ' : 'Not quite — '}
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
