'use client';
import { useCallback, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  Panel,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { useEditor } from '../hooks/useEditor';
import EntityNode from './EntityNode';
import EntityModal from './EntityModal';
import Toolbar from './Toolbar';
import CodeModal from './CodeModal';
import ValidationPanel from './ValidationPanel';
import { MEntity } from '../../metamodel/types';
import { validateModel } from '../../metamodel/validator';
import { generateTypeScript } from '../../generator/typescript';
import { CheckCircle2, AlertCircle, Info, ShieldCheck } from 'lucide-react';

const NODE_TYPES = { entityNode: EntityNode };

export default function EditorCanvas() {
  const editor = useEditor();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEntity, setEditingEntity] = useState<MEntity | undefined>(undefined);
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<string[] | null>(null);

  // Injecter les callbacks dans les données des nœuds
  const nodesWithCbs = editor.nodes.map((n) => ({
    ...n,
    data: {
      ...n.data,
      onDelete: editor.deleteEntity,
      onEdit: (id: string) => {
        const model = editor.toModel();
        const ent = model.entities.find((e) => e.id === id);
        if (ent) { setEditingEntity(ent); setModalOpen(true); }
      },
    },
  }));

  const openCreateModal = () => { setEditingEntity(undefined); setModalOpen(true); };

  const handleSaveEntity = useCallback(
    (entity: MEntity) => {
      if (editingEntity) editor.updateEntity(entity.id, entity);
      else editor.addEntity(entity);
      setEditingEntity(undefined);
    },
    [editingEntity, editor],
  );

  const handleGenerate = async () => {
    const model = editor.toModel();
    // Valider d'abord
    const result = validateModel(model);
    if (!result.valid) {
      setValidationErrors(result.errors);
      return;
    }
    try {
      const code = await generateTypeScript(model);
      setGeneratedCode(code);
    } catch (e: unknown) {
      // Fallback: génération locale si backend offline
      const { generateLocalTypeScript } = await import('./localGenerator');
      setGeneratedCode(generateLocalTypeScript(model));
    }
  };

  const handleValidate = () => {
    const result = validateModel(editor.toModel());
    setValidationErrors(result.errors);
  };

  return (
    <div className="w-screen h-screen relative overflow-hidden" style={{ background: '#0d0f14' }}>
      {/* ── Toolbar ── */}
      <Toolbar
        entityCount={editor.nodes.length}
        relationCount={editor.edges.length}
        onAddEntity={openCreateModal}
        onSave={editor.saveModel}
        onExport={editor.exportJson}
        onGenerate={handleGenerate}
        onLoad={editor.loadFromApi}
      />

      {/* ── Toast notification ── */}
      {editor.status && (
        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-mono shadow-2xl animate-fade-in pointer-events-none"
          style={{
            border: editor.status.kind === 'success'
              ? '1px solid #34d39940'
              : editor.status.kind === 'error'
              ? '1px solid #f8717140'
              : '1px solid #4f8ef740',
            background: editor.status.kind === 'success'
              ? '#34d39912'
              : editor.status.kind === 'error'
              ? '#f8717112'
              : '#4f8ef712',
            color: editor.status.kind === 'success'
              ? '#34d399'
              : editor.status.kind === 'error'
              ? '#f87171'
              : '#4f8ef7',
            backdropFilter: 'blur(8px)',
          }}
        >
          {editor.status.kind === 'success' && <CheckCircle2 size={14} />}
          {editor.status.kind === 'error' && <AlertCircle size={14} />}
          {editor.status.kind === 'info' && <Info size={14} />}
          {editor.status.msg}
        </div>
      )}

      {/* ── React Flow ── */}
      <ReactFlow
        nodes={nodesWithCbs}
        edges={editor.edges}
        onNodesChange={editor.onNodesChange}
        onEdgesChange={editor.onEdgesChange}
        onConnect={editor.onConnect}
        nodeTypes={NODE_TYPES}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        deleteKeyCode="Delete"
        minZoom={0.2}
        maxZoom={2}
        style={{ background: '#0d0f14' }}
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={28}
          size={1}
          color="#1e2536"
        />

        <Controls
          style={{
            background: '#1a1f2e',
            border: '1px solid #252b3b',
            borderRadius: '12px',
            boxShadow: '0 4px 16px #00000040',
          }}
        />

        <MiniMap
          style={{
            background: '#1a1f2e',
            border: '1px solid #252b3b',
            borderRadius: '12px',
          }}
          nodeColor="#2d5299"
          maskColor="rgba(13,15,20,0.6)"
          zoomable
          pannable
        />

        {/* ── État vide ── */}
        {editor.nodes.length === 0 && (
          <Panel position="top-center">
            <div
              className="mt-24 text-center px-8 py-6 rounded-2xl"
              style={{
                background: '#1a1f2e80',
                border: '1px dashed #252b3b',
                backdropFilter: 'blur(8px)',
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3"
                style={{ background: '#4f8ef715', border: '1px solid #4f8ef730' }}
              >
                <span className="text-xl">◈</span>
              </div>
              <p className="text-primary/70 font-mono text-sm font-medium">
                Commencer votre modèle
              </p>
              <p className="text-muted font-mono text-xs mt-1">
                Cliquez sur{' '}
                <span className="text-accent font-bold">+ Entité</span>{' '}
                pour ajouter votre première entité
              </p>
              <p className="text-muted/60 font-mono text-xs mt-1">
                Reliez les entités en glissant d'un handle <span className="text-accent">●</span> à l'autre
              </p>
            </div>
          </Panel>
        )}

        {/* ── Bouton Valider (coin bas-droit) ── */}
        <Panel position="bottom-right">
          <button
            onClick={handleValidate}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono transition-all hover:scale-105 active:scale-95 mb-2 mr-1"
            style={{
              background: '#1a1f2e',
              border: '1px solid #252b3b',
              color: '#6b7280',
              boxShadow: '0 2px 8px #00000040',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#e2e8f0'; e.currentTarget.style.borderColor = '#4f8ef740'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#6b7280'; e.currentTarget.style.borderColor = '#252b3b'; }}
          >
            <ShieldCheck size={13} />
            Valider
          </button>
        </Panel>
      </ReactFlow>

      {/* ── Modals ── */}
      {modalOpen && (
        <EntityModal
          entity={editingEntity}
          onSave={handleSaveEntity}
          onClose={() => { setModalOpen(false); setEditingEntity(undefined); }}
        />
      )}

      {generatedCode !== null && (
        <CodeModal code={generatedCode} onClose={() => setGeneratedCode(null)} />
      )}

      {validationErrors !== null && (
        <ValidationPanel
          errors={validationErrors}
          onClose={() => setValidationErrors(null)}
        />
      )}
    </div>
  );
}
