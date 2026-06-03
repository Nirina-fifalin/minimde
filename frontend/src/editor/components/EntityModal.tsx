'use client';
import { useState, useEffect, useRef } from 'react';
import { X, Plus, Trash2, AlertCircle } from 'lucide-react';
import { MAttribute, MEntity, ATTRIBUTE_TYPES, AttributeType, ATTRIBUTE_TYPE_COLORS } from '../../metamodel/types';

interface Props {
  entity?: MEntity;
  onSave: (entity: MEntity) => void;
  onClose: () => void;
}

export default function EntityModal({ entity, onSave, onClose }: Props) {
  const [name, setName] = useState(entity?.name ?? '');
  const [attributes, setAttributes] = useState<MAttribute[]>(
    entity?.attributes ? [...entity.attributes] : [],
  );
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setName(entity?.name ?? '');
    setAttributes(entity?.attributes ? [...entity.attributes] : []);
    setError('');
    setTimeout(() => inputRef.current?.focus(), 50);
  }, [entity]);

  const addAttr = () =>
    setAttributes((prev) => [...prev, { name: '', type: 'string' }]);

  const removeAttr = (i: number) =>
    setAttributes((prev) => prev.filter((_, j) => j !== i));

  const updateAttr = (i: number, field: keyof MAttribute, value: string) =>
    setAttributes((prev) =>
      prev.map((a, j) => (j === i ? { ...a, [field]: value } : a)),
    );

  const handleSave = () => {
    if (!name.trim()) {
      setError("Le nom de l'entité est requis.");
      return;
    }
    for (const attr of attributes) {
      if (!attr.name.trim()) {
        setError('Tous les attributs doivent avoir un nom.');
        return;
      }
    }
    setError('');
    onSave({
      id: entity?.id ?? `entity-${Date.now()}`,
      name: name.trim(),
      attributes,
      position: entity?.position,
    });
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.metaKey) handleSave();
    if (e.key === 'Escape') onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(6px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-md rounded-2xl overflow-hidden shadow-2xl animate-slide-up"
        style={{ background: '#1a1f2e', border: '1px solid #252b3b' }}
        onKeyDown={handleKeyDown}
      >
        {/* ── Header ── */}
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: '1px solid #252b3b' }}
        >
          <div>
            <h2 className="font-mono font-bold text-accent text-base">
              {entity ? '✏️ Modifier l\'entité' : '➕ Nouvelle entité'}
            </h2>
            <p className="text-muted text-xs font-mono mt-0.5">
              {entity ? `id: ${entity.id}` : 'Définir nom & attributs'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-border transition-colors"
          >
            <X size={15} className="text-muted" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* ── Nom ── */}
          <div>
            <label className="block text-xs font-mono text-muted mb-1.5 uppercase tracking-widest">
              Nom de l'entité
            </label>
            <input
              ref={inputRef}
              value={name}
              onChange={(e) => { setName(e.target.value); setError(''); }}
              placeholder="ex: User, Product, Order…"
              className="w-full rounded-lg px-3 py-2.5 text-sm font-mono text-primary placeholder-muted/50 focus:outline-none transition-colors"
              style={{
                background: '#141720',
                border: error && !name.trim() ? '1px solid #f87171' : '1px solid #252b3b',
              }}
              onFocus={(e) =>
                (e.currentTarget.style.borderColor = error && !name.trim() ? '#f87171' : '#4f8ef7')
              }
              onBlur={(e) =>
                (e.currentTarget.style.borderColor = error && !name.trim() ? '#f87171' : '#252b3b')
              }
            />
          </div>

          {/* ── Attributs ── */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-mono text-muted uppercase tracking-widest">
                Attributs ({attributes.length})
              </label>
              <button
                onClick={addAttr}
                className="flex items-center gap-1 text-xs font-mono text-accent hover:text-white transition-colors px-2 py-1 rounded hover:bg-accent/15"
              >
                <Plus size={11} />
                Ajouter
              </button>
            </div>

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {attributes.length === 0 && (
                <div
                  className="text-center py-4 rounded-lg"
                  style={{ border: '1px dashed #252b3b' }}
                >
                  <p className="text-xs text-muted/60 font-mono italic">
                    Aucun attribut — cliquez sur "Ajouter"
                  </p>
                </div>
              )}
              {attributes.map((attr, i) => {
                const color = ATTRIBUTE_TYPE_COLORS[attr.type] ?? '#9ca3af';
                return (
                  <div key={i} className="flex gap-2 items-center group">
                    <input
                      value={attr.name}
                      onChange={(e) => updateAttr(i, 'name', e.target.value)}
                      placeholder="nom"
                      className="flex-1 rounded-lg px-2.5 py-1.5 text-xs font-mono text-primary placeholder-muted/50 focus:outline-none transition-colors min-w-0"
                      style={{ background: '#141720', border: '1px solid #252b3b' }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = '#4f8ef7')}
                      onBlur={(e) => (e.currentTarget.style.borderColor = '#252b3b')}
                    />
                    <select
                      value={attr.type}
                      onChange={(e) => updateAttr(i, 'type', e.target.value as AttributeType)}
                      className="rounded-lg px-2 py-1.5 text-xs font-mono focus:outline-none transition-colors cursor-pointer"
                      style={{
                        background: '#141720',
                        border: `1px solid ${color}50`,
                        color,
                        minWidth: '80px',
                      }}
                    >
                      {ATTRIBUTE_TYPES.map((t) => (
                        <option key={t} value={t} style={{ color: '#e2e8f0', background: '#141720' }}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => removeAttr(i)}
                      className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-danger/20 transition-all flex-shrink-0"
                    >
                      <Trash2 size={11} className="text-danger" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Erreur ── */}
          {error && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-danger/10 border border-danger/30">
              <AlertCircle size={13} className="text-danger flex-shrink-0" />
              <p className="text-xs font-mono text-danger">{error}</p>
            </div>
          )}
        </div>

        {/* ── Footer ── */}
        <div
          className="flex gap-2 px-5 py-4"
          style={{ borderTop: '1px solid #252b3b' }}
        >
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 rounded-xl text-sm font-mono text-muted hover:text-primary hover:bg-border transition-all"
            style={{ border: '1px solid #252b3b' }}
          >
            Annuler
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2 rounded-xl text-sm font-mono font-bold text-white transition-all hover:opacity-90 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #2d5299 0%, #4f8ef7 100%)',
              boxShadow: '0 2px 12px #4f8ef740',
            }}
          >
            {entity ? 'Mettre à jour' : 'Créer l\'entité'}
          </button>
        </div>
      </div>
    </div>
  );
}
