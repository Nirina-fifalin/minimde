'use client';
import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Trash2, Pencil } from 'lucide-react';
import { MAttribute, ATTRIBUTE_TYPE_COLORS } from '../../metamodel/types';

interface EntityNodeData {
  name: string;
  attributes: MAttribute[];
  onDelete?: (id: string) => void;
  onEdit?: (id: string) => void;
}

interface EntityNodeProps {
  id: string;
  data: EntityNodeData;
  selected: boolean;
}

function EntityNode({ id, data, selected }: EntityNodeProps) {
  return (
    <div
      className="min-w-[210px] max-w-[280px] rounded-xl overflow-hidden shadow-2xl transition-all duration-150"
      style={{
        background: '#1a1f2e',
        border: selected ? '1.5px solid #4f8ef7' : '1.5px solid #252b3b',
        boxShadow: selected
          ? '0 0 0 3px #4f8ef720, 0 8px 32px #00000060'
          : '0 4px 24px #00000050',
      }}
    >
      {/* ── Header ── */}
      <div
        className="px-3 py-2.5 flex items-center justify-between gap-2"
        style={{
          background: 'linear-gradient(135deg, #1c3660 0%, #2d5299 100%)',
          borderBottom: '1px solid #3a5fa040',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-accent/60 font-mono text-xs">◈</span>
          <span className="font-mono font-bold text-sm text-white tracking-wide truncate">
            {data.name || 'Sans nom'}
          </span>
        </div>
        <div className="flex gap-1 flex-shrink-0">
          <button
            onClick={(e) => { e.stopPropagation(); data.onEdit?.(id); }}
            title="Modifier"
            className="p-1 rounded hover:bg-white/20 transition-colors group"
          >
            <Pencil size={11} className="text-white/60 group-hover:text-white transition-colors" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); data.onDelete?.(id); }}
            title="Supprimer"
            className="p-1 rounded hover:bg-red-500/40 transition-colors group"
          >
            <Trash2 size={11} className="text-white/60 group-hover:text-red-300 transition-colors" />
          </button>
        </div>
      </div>

      {/* ── Stéréotype ── */}
      <div
        className="px-3 py-1"
        style={{ background: '#141720', borderBottom: '1px solid #252b3b' }}
      >
        <span className="text-xs text-muted font-mono italic">«entity»</span>
      </div>

      {/* ── Attributs ── */}
      <div className="py-1" style={{ background: '#1a1f2e' }}>
        {data.attributes.length === 0 ? (
          <p className="text-xs text-muted/60 px-3 py-2 italic font-mono">aucun attribut</p>
        ) : (
          data.attributes.map((attr, i) => {
            const color = ATTRIBUTE_TYPE_COLORS[attr.type] ?? '#9ca3af';
            return (
              <div
                key={i}
                className="flex items-center justify-between px-3 py-1 hover:bg-white/4 transition-colors"
                style={{ borderBottom: i < data.attributes.length - 1 ? '1px solid #252b3b30' : 'none' }}
              >
                <span className="text-xs font-mono text-primary/85 truncate mr-2">
                  {attr.name}
                </span>
                <span
                  className="text-xs font-mono px-1.5 py-0.5 rounded flex-shrink-0"
                  style={{
                    color,
                    background: `${color}18`,
                    border: `1px solid ${color}35`,
                  }}
                >
                  {attr.type}
                </span>
              </div>
            );
          })
        )}
      </div>

      {/* ── Handles ── */}
      <Handle
        type="target"
        position={Position.Left}
        style={{
          background: '#4f8ef7',
          border: '2px solid #0d0f14',
          width: 12,
          height: 12,
          left: -6,
        }}
      />
      <Handle
        type="source"
        position={Position.Right}
        style={{
          background: '#4f8ef7',
          border: '2px solid #0d0f14',
          width: 12,
          height: 12,
          right: -6,
        }}
      />
    </div>
  );
}

export default memo(EntityNode);
