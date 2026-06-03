'use client';
import { AlertCircle, CheckCircle, X } from 'lucide-react';

interface Props {
  errors: string[];
  onClose: () => void;
}

export default function ValidationPanel({ errors, onClose }: Props) {
  const isValid = errors.length === 0;

  return (
    <div
      className="absolute bottom-20 right-4 z-40 w-80 rounded-xl overflow-hidden shadow-2xl animate-slide-up"
      style={{ background: '#1a1f2e', border: `1px solid ${isValid ? '#34d39930' : '#f8717130'}` }}
    >
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{
          background: isValid ? '#34d39910' : '#f8717110',
          borderBottom: `1px solid ${isValid ? '#34d39920' : '#f8717120'}`,
        }}
      >
        <div className="flex items-center gap-2">
          {isValid ? (
            <CheckCircle size={14} className="text-success" />
          ) : (
            <AlertCircle size={14} className="text-danger" />
          )}
          <span className="font-mono font-bold text-xs" style={{ color: isValid ? '#34d399' : '#f87171' }}>
            {isValid ? 'Modèle valide ✓' : `${errors.length} erreur(s) détectée(s)`}
          </span>
        </div>
        <button onClick={onClose} className="p-1 rounded hover:bg-border transition-colors">
          <X size={12} className="text-muted" />
        </button>
      </div>

      {!isValid && (
        <div className="p-3 space-y-1.5 max-h-48 overflow-y-auto">
          {errors.map((err, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-danger/60 text-xs font-mono mt-0.5 flex-shrink-0">•</span>
              <p className="text-xs font-mono text-primary/80">{err}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
