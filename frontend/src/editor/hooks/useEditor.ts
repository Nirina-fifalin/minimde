import { useCallback, useState } from 'react';
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Connection,
  Edge,
  EdgeChange,
  Node,
  NodeChange,
} from '@xyflow/react';
import { MEntity, MModel } from '../../metamodel/types';
import { storageApi } from '../../storage/modelStorage';

export type StatusType = { kind: 'success' | 'error' | 'info'; msg: string } | null;

let _counter = 0;

export function useEditor() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [status, setStatus] = useState<StatusType>(null);

  const notify = useCallback((kind: 'success' | 'error' | 'info', msg: string) => {
    setStatus({ kind, msg });
    setTimeout(() => setStatus(null), 3500);
  }, []);

  // ── Conversion state → MModel ──────────────────────────────────────────────
  const toModel = useCallback((): MModel => ({
    entities: nodes.map((n) => ({
      id: n.id,
      name: n.data.name as string,
      attributes: (n.data.attributes as MEntity['attributes']) ?? [],
      position: n.position,
    })),
    relations: edges.map((e) => ({
      id: e.id,
      sourceId: e.source,
      targetId: e.target,
      label: (e.label as string) ?? '',
    })),
  }), [nodes, edges]);

  // ── Charger depuis API ─────────────────────────────────────────────────────
  const loadFromApi = useCallback(async () => {
    try {
      const model = await storageApi.getModel();
      setNodes(
        model.entities.map((e) => ({
          id: e.id,
          type: 'entityNode',
          position: e.position ?? { x: 80 + _counter++ * 60, y: 80 },
          data: { name: e.name, attributes: e.attributes },
        })),
      );
      setEdges(
        model.relations.map((r) => ({
          id: r.id,
          source: r.sourceId,
          target: r.targetId,
          label: r.label ?? '',
          animated: true,
          style: { stroke: '#4f8ef7', strokeWidth: 2 },
        })),
      );
      notify('info', 'Modèle chargé depuis le serveur.');
    } catch (e: unknown) {
      notify('error', e instanceof Error ? e.message : 'Impossible de charger le modèle.');
    }
  }, [notify]);

  // ── Sauvegarder ───────────────────────────────────────────────────────────
  const saveModel = useCallback(async () => {
    try {
      await storageApi.saveModel(toModel());
      notify('success', 'Modèle sauvegardé avec succès !');
    } catch (e: unknown) {
      notify('error', e instanceof Error ? e.message : 'Erreur de sauvegarde.');
    }
  }, [toModel, notify]);

  // ── Ajouter entité ────────────────────────────────────────────────────────
  const addEntity = useCallback((entity: MEntity) => {
    const node: Node = {
      id: entity.id,
      type: 'entityNode',
      position: entity.position ?? {
        x: 100 + (_counter % 5) * 230,
        y: 100 + Math.floor(_counter / 5) * 200,
      },
      data: { name: entity.name, attributes: entity.attributes },
    };
    _counter++;
    setNodes((prev) => [...prev, node]);
  }, []);

  // ── Mettre à jour entité ──────────────────────────────────────────────────
  const updateEntity = useCallback((id: string, entity: MEntity) => {
    setNodes((prev) =>
      prev.map((n) =>
        n.id === id
          ? { ...n, data: { ...n.data, name: entity.name, attributes: entity.attributes } }
          : n,
      ),
    );
  }, []);

  // ── Supprimer entité ──────────────────────────────────────────────────────
  const deleteEntity = useCallback((id: string) => {
    setNodes((prev) => prev.filter((n) => n.id !== id));
    setEdges((prev) => prev.filter((e) => e.source !== id && e.target !== id));
    notify('info', 'Entité supprimée.');
  }, [notify]);

  // ── Supprimer relation ────────────────────────────────────────────────────
  const deleteRelation = useCallback((id: string) => {
    setEdges((prev) => prev.filter((e) => e.id !== id));
  }, []);

  // ── React Flow handlers ───────────────────────────────────────────────────
  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [],
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    [],
  );

  const onConnect = useCallback((connection: Connection) => {
    const edge: Edge = {
      ...connection,
      id: `rel-${Date.now()}`,
      animated: true,
      label: '',
      style: { stroke: '#4f8ef7', strokeWidth: 2 },
    };
    setEdges((eds) => addEdge(edge, eds));
  }, []);

  // ── Export JSON ───────────────────────────────────────────────────────────
  const exportJson = useCallback(() => {
    storageApi.exportJson(toModel());
    notify('success', 'Fichier JSON exporté !');
  }, [toModel, notify]);

  return {
    nodes,
    edges,
    status,
    toModel,
    loadFromApi,
    saveModel,
    addEntity,
    updateEntity,
    deleteEntity,
    deleteRelation,
    onNodesChange,
    onEdgesChange,
    onConnect,
    exportJson,
  };
}
