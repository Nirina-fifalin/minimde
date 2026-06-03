'use client';
import { Plus, Save, Download, Zap, RefreshCw, Box } from 'lucide-react';

interface Props {
  entityCount: number;
  relationCount: number;
  onAddEntity: () => void;
  onSave: () => void;
  onExport: () => void;
  onGenerate: () => void;
  onLoad: () => void;
}

export default function Toolbar({
  entityCount,
  relationCount,
  onAddEntity,
  onSave,
  onExport,
  onGenerate,
  onLoad,
}: Props) {
  return (
    <div
      className="absolute top-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5"
      style={{
        background: '#141720ee',
        backdropFilter: 'blur(16px)',
        border: '1px solid #252b3b',
        borderRadius: '16px',
        padding: '8px 14px',
        boxShadow: '0 8px 32px #00000060',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 mr-2">
        <div
          className="w-6 h-6 rounded-md flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #2d5299, #4f8ef7)' }}
        >
          <Box size={12} className="text-white" />
        </div>
        <span className="font-mono font-bold text-accent text-sm tracking-tight">MiniMDE</span>
      </div>

      <div className="w-px h-5 bg-border mx-1" />

      <ToolBtn icon={<Plus size={14} />} label="Entité" onClick={onAddEntity} variant="accent" />
      <ToolBtn icon={<RefreshCw size={14} />} label="Charger" onClick={onLoad} />
      <ToolBtn icon={<Save size={14} />} label="Sauvegarder" onClick={onSave} />
      <ToolBtn icon={<Download size={14} />} label="Export JSON" onClick={onExport} />

      <div className="w-px h-5 bg-border mx-1" />

      <ToolBtn icon={<Zap size={14} />} label="Générer TS" onClick={onGenerate} variant="success" />

      <div className="w-px h-5 bg-border mx-1" />

      {/* Stats */}
      <div className="flex items-center gap-3 ml-1">
        <Stat label="entités" value={entityCount} color="#4f8ef7" />
        <Stat label="relations" value={relationCount} color="#34d399" />
      </div>
    </div>
  );
}

function ToolBtn({
  icon,
  label,
  onClick,
  variant,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  variant?: 'accent' | 'success';
}) {
  const styles = {
    accent: { color: '#4f8ef7', hoverBg: '#4f8ef715', border: '1px solid #4f8ef730' },
    success: { color: '#34d399', hoverBg: '#34d39915', border: '1px solid #34d39930' },
    default: { color: '#9ca3af', hoverBg: '#ffffff10', border: '1px solid transparent' },
  };

  const s = variant ? styles[variant] : styles.default;

  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all duration-150 hover:scale-105 active:scale-95"
      style={{ color: s.color, border: s.border }}
      onMouseEnter={(e) => (e.currentTarget.style.background = s.hoverBg)}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
      title={label}
    >
      {icon}
      <span className="hidden md:inline">{label}</span>
    </button>
  );
}

function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex items-center gap-1">
      <span className="font-mono font-bold text-sm" style={{ color }}>
        {value}
      </span>
      <span className="font-mono text-xs text-muted hidden lg:inline">{label}</span>
    </div>
  );
}
