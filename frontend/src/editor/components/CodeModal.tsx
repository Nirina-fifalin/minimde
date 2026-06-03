'use client';
import { useState } from 'react';
import { X, Copy, Download, Check } from 'lucide-react';
import { downloadTypeScript } from '../../generator/typescript';

interface Props {
  code: string;
  onClose: () => void;
}

export default function CodeModal({ code, onClose }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Colorisation basique TypeScript
  const highlighted = code
    .replace(/\/\/.*/g, (m) => `<span style="color:#6b7280;font-style:italic">${m}</span>`)
    .replace(
      /\b(export|interface|class|constructor|public|extends|implements|readonly|type)\b/g,
      '<span style="color:#c792ea">$1</span>',
    )
    .replace(
      /\b(string|number|boolean|Date|any|void|null|undefined)\b/g,
      '<span style="color:#34d399">$1</span>',
    );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl overflow-hidden shadow-2xl animate-slide-up"
        style={{ background: '#1a1f2e', border: '1px solid #252b3b' }}
      >
        {/* ── Header ── */}
        <div
          className="flex items-center justify-between px-5 py-4 flex-shrink-0"
          style={{ borderBottom: '1px solid #252b3b' }}
        >
          <div>
            <h2 className="font-mono font-bold text-success text-base">
              Code TypeScript généré
            </h2>
            <p className="text-muted text-xs font-mono mt-0.5">
              {code.split('\n').length} lignes
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-border transition-colors"
          >
            <X size={15} className="text-muted" />
          </button>
        </div>

        {/* ── Code ── */}
        <div
          className="flex-1 overflow-auto p-5"
          style={{ background: '#0d1117' }}
        >
          <pre className="text-xs font-mono leading-relaxed">
            <code dangerouslySetInnerHTML={{ __html: highlighted }} style={{ color: '#e2e8f0' }} />
          </pre>
        </div>

        {/* ── Footer ── */}
        <div
          className="flex gap-2 px-5 py-4 flex-shrink-0"
          style={{ borderTop: '1px solid #252b3b' }}
        >
          <button
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-mono transition-all hover:opacity-90 active:scale-95"
            style={{
              background: copied ? '#34d39920' : '#252b3b',
              border: copied ? '1px solid #34d39940' : '1px solid #252b3b',
              color: copied ? '#34d399' : '#9ca3af',
            }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copié !' : 'Copier'}
          </button>
          <button
            onClick={() => downloadTypeScript(code)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-mono font-bold transition-all hover:opacity-90 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #14532d 0%, #16a34a 100%)',
              color: '#34d399',
              border: '1px solid #34d39930',
              boxShadow: '0 2px 12px #34d39920',
            }}
          >
            <Download size={14} />
            Télécharger .ts
          </button>
        </div>
      </div>
    </div>
  );
}
