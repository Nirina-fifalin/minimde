import { MModel } from '../metamodel/types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';

async function apiCall<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message ?? `HTTP ${res.status}`);
  }

  return res.json();
}

export const storageApi = {
  getModel: (): Promise<MModel> => apiCall('/editor/model'),

  saveModel: (model: MModel): Promise<MModel> =>
    apiCall('/editor/model', { method: 'POST', body: JSON.stringify(model) }),

  validate: (model: MModel) =>
    apiCall('/editor/validate', { method: 'POST', body: JSON.stringify(model) }),

  exportJson(model: MModel): void {
    const payload = {
      entities: model.entities.map((e) => ({
        name: e.name,
        attributes: e.attributes,
      })),
      relations: model.relations.map((r) => ({
        source: r.sourceId,
        target: r.targetId,
        label: r.label ?? '',
      })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `minimde-model-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },
};
