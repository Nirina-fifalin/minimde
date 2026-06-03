import { MModel } from '../metamodel/types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';

export async function generateTypeScript(model: MModel): Promise<string> {
  const res = await fetch(`${API_BASE}/generator/typescript`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(model),
  });

  if (!res.ok) {
    throw new Error(`Erreur de génération: HTTP ${res.status}`);
  }

  const data = await res.json();
  return data.code as string;
}

export function downloadTypeScript(code: string): void {
  const blob = new Blob([code], { type: 'text/typescript' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `minimde-generated-${Date.now()}.ts`;
  a.click();
  URL.revokeObjectURL(url);
}
