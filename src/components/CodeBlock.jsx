import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

export default function CodeBlock({ filename, code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="code-box">
      <div className="code-header">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
          <Terminal size={14} color="#38bdf8" />
          <strong>{filename}</strong>
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="btn-secondary"
          style={{ padding: '0.3rem 0.7rem', fontSize: '0.78rem' }}
        >
          {copied ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
          {copied ? 'Copied!' : 'Copy Code'}
        </button>
      </div>
      <pre className="code-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}
