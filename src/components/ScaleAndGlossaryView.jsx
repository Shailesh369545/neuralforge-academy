import { useState } from 'react';
import { Layers, BookA, Search } from 'lucide-react';
import { MODEL_SCALE_LADDER } from '../data/curriculum';
import { AI_GLOSSARY } from '../data/resources';

export default function ScaleAndGlossaryView() {
  const [termFilter, setTermFilter] = useState('');

  const filteredGlossary = AI_GLOSSARY.filter(
    (g) =>
      g.term.toLowerCase().includes(termFilter.toLowerCase()) ||
      g.meaning.toLowerCase().includes(termFilter.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Small to Large Model Scale Ladder */}
      <div className="card">
        <div className="section-header" style={{ marginBottom: '0.9rem' }}>
          <div>
            <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Layers size={22} color="#38bdf8" /> Small-to-Large AI Model Scale Ladder
            </h2>
            <p className="section-subtitle">
              Understand exactly how models grow from 2 parameters on a laptop CPU to 671B+ frontier Mixture-of-Experts systems.
            </p>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="scale-table">
            <thead>
              <tr>
                <th>Tier</th>
                <th>Architecture Examples</th>
                <th>Parameters</th>
                <th>Data Scale</th>
                <th>Compute / Hardware</th>
                <th>Best Real-World Use Case</th>
              </tr>
            </thead>
            <tbody>
              {MODEL_SCALE_LADDER.map((row) => (
                <tr key={row.tier}>
                  <td><strong>{row.tier}</strong></td>
                  <td style={{ color: '#38bdf8' }}>{row.architecture}</td>
                  <td style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.82rem' }}>{row.params}</td>
                  <td style={{ color: '#cbd5e1' }}>{row.dataNeeded}</td>
                  <td style={{ color: '#a78bfa' }}>{row.hardware}</td>
                  <td style={{ color: '#94a3b8' }}>{row.useCase}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Plain-English Glossary */}
      <div>
        <div className="section-header">
          <div>
            <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookA size={22} color="#34d399" /> Plain-English AI/ML Glossary
            </h2>
            <p className="section-subtitle">Zero jargon walls—clear explanations for every key concept.</p>
          </div>
          <div style={{ position: 'relative', minWidth: '260px' }}>
            <Search
              size={15}
              color="#64748b"
              style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              className="search-input"
              style={{ width: '100%', paddingLeft: '2.2rem' }}
              placeholder="Filter terms (e.g. LoRA, Tensor, MoE)..."
              value={termFilter}
              onChange={(e) => setTermFilter(e.target.value)}
            />
          </div>
        </div>

        <div className="grid-2">
          {filteredGlossary.map((item) => (
            <div key={item.term} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <h3 style={{ fontSize: '1.05rem', color: '#f8fafc' }}>{item.term}</h3>
                <span className="badge badge-neutral">{item.level}</span>
              </div>
              <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.9rem' }}>{item.meaning}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
