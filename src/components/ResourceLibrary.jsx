import { useMemo, useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  FileText,
  Globe,
  Bookmark,
  Plus,
  Search,
  Video,
  Trash2
} from 'lucide-react';
import { INTERNET_RESOURCES } from '../data/resources';

const CATEGORIES = ['All', 'Saved', 'Books', 'Tutorials & Courses', 'Articles & Papers', 'Websites & Hubs'];

function CategoryIcon({ category }) {
  if (category === 'Books') return <BookOpen size={15} color="#34d399" />;
  if (category === 'Tutorials & Courses') return <Video size={15} color="#a78bfa" />;
  if (category === 'Articles & Papers') return <FileText size={15} color="#fbbf24" />;
  return <Globe size={15} color="#38bdf8" />;
}

export default function ResourceLibrary({ savedIds, onToggleSave, customResources, onAddCustom, onRemoveCustom }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [showAddForm, setShowAddForm] = useState(false);

  const [form, setForm] = useState({
    title: '',
    author: '',
    category: 'Articles & Papers',
    level: 'Beginner',
    url: '',
    whyRead: ''
  });

  const allResources = useMemo(() => [...customResources, ...INTERNET_RESOURCES], [customResources]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allResources.filter((item) => {
      if (category === 'Saved' && !savedIds.includes(item.id)) return false;
      if (category !== 'All' && category !== 'Saved' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.whyRead.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [allResources, category, query, savedIds]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.url.trim()) return;
    const normalizedUrl = form.url.startsWith('http') ? form.url.trim() : `https://${form.url.trim()}`;
    onAddCustom({
      id: `custom-${Date.now()}`,
      title: form.title.trim(),
      author: form.author.trim() || 'Community / Personal Note',
      category: form.category,
      level: form.level,
      url: normalizedUrl,
      whyRead: form.whyRead.trim() || 'Added to your personal AI/ML learning vault.',
      tags: ['Custom', form.category],
      isCustom: true
    });
    setForm({ title: '', author: '', category: 'Articles & Papers', level: 'Beginner', url: '', whyRead: '' });
    setShowAddForm(false);
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Curated Internet AI/ML Vault (Books, Papers, Websites & Tutorials)</h2>
          <p className="section-subtitle">
            Every essential free resource on the internet—organized cleanly so you never get lost in AI hype.
          </p>
        </div>
        <button type="button" className="btn-primary" onClick={() => setShowAddForm((v) => !v)}>
          <Plus size={16} /> {showAddForm ? 'Close Form' : 'Add Your Own Link'}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleSubmit} className="card" style={{ marginBottom: '1.4rem' }}>
          <h3 style={{ fontSize: '1.05rem', marginBottom: '0.85rem' }}>Save a New Article, Book, Website, or Tutorial</h3>
          <div className="grid-2" style={{ gap: '0.75rem' }}>
            <input
              className="text-input"
              placeholder="Title (e.g. Prompt Engineering Guide)"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              required
            />
            <input
              className="text-input"
              placeholder="Author / Site (e.g. DAIR.AI)"
              value={form.author}
              onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
            />
            <select
              className="select-input"
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            >
              <option>Books</option>
              <option>Tutorials & Courses</option>
              <option>Articles & Papers</option>
              <option>Websites & Hubs</option>
            </select>
            <select
              className="select-input"
              value={form.level}
              onChange={(e) => setForm((f) => ({ ...f, level: e.target.value }))}
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
              <option>Frontier</option>
            </select>
            <input
              className="text-input"
              placeholder="URL (https://...)"
              value={form.url}
              onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))}
              required
            />
            <input
              className="text-input"
              placeholder="Short plain-English summary..."
              value={form.whyRead}
              onChange={(e) => setForm((f) => ({ ...f, whyRead: e.target.value }))}
            />
          </div>
          <div style={{ marginTop: '0.85rem' }}>
            <button type="submit" className="btn-primary">
              Save to My Vault
            </button>
          </div>
        </form>
      )}

      <div className="filter-bar">
        <div style={{ position: 'relative', flex: '1 1 260px' }}>
          <Search
            size={16}
            color="#64748b"
            style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            type="text"
            className="search-input"
            style={{ width: '100%', paddingLeft: '2.4rem' }}
            placeholder="Search books, Karpathy, Transformers, PyTorch, DeepSeek, arXiv..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="chip-group">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
              {cat === 'Saved' ? ` (${savedIds.length})` : ''}
            </button>
          ))}
        </div>
      </div>

      <div className="grid-3">
        {filtered.map((item) => {
          const isSaved = savedIds.includes(item.id);
          return (
            <article key={item.id} className="card interactive" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.85rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.55rem' }}>
                  <span className="badge badge-neutral">
                    <CategoryIcon category={item.category} />
                    {item.category}
                  </span>
                  <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                    <button
                      type="button"
                      title={isSaved ? 'Remove bookmark' : 'Bookmark resource'}
                      onClick={() => onToggleSave(item.id)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: isSaved ? '#fbbf24' : '#64748b',
                        padding: '0.2rem'
                      }}
                    >
                      <Bookmark size={17} fill={isSaved ? '#fbbf24' : 'none'} />
                    </button>
                    {item.isCustom && (
                      <button
                        type="button"
                        title="Delete custom resource"
                        onClick={() => onRemoveCustom(item.id)}
                        style={{ background: 'transparent', border: 'none', color: '#fb7185', padding: '0.2rem' }}
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>

                <h3 style={{ fontSize: '1.05rem', lineHeight: 1.3, marginBottom: '0.25rem' }}>{item.title}</h3>
                <div style={{ fontSize: '0.8rem', color: '#38bdf8', marginBottom: '0.55rem' }}>
                  {item.author} • <span style={{ color: '#94a3b8' }}>{item.level}</span>
                </div>
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#cbd5e1' }}>{item.whyRead}</p>
              </div>

              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.75rem' }}>
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: '0.72rem',
                        padding: '0.18rem 0.5rem',
                        borderRadius: '6px',
                        background: 'rgba(148, 163, 184, 0.1)',
                        color: '#94a3b8'
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                  style={{ width: '100%', justifyContent: 'center', fontSize: '0.84rem', padding: '0.55rem 0.9rem' }}
                >
                  Open Resource <ExternalLink size={14} />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="card" style={{ textAlign: 'center', color: '#94a3b8' }}>
          No matching resources found. Try clearing your search filter.
        </div>
      )}
    </div>
  );
}
