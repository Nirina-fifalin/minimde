// Générateur TypeScript côté client (fallback si backend offline)
import { MModel, MAttribute } from '../../metamodel/types';

function tsType(type: string): string {
  const map: Record<string, string> = {
    string: 'string', number: 'number', boolean: 'boolean', Date: 'Date', any: 'any',
  };
  return map[type] ?? 'any';
}

export function generateLocalTypeScript(model: MModel): string {
  const lines: string[] = [
    '// ============================================',
    '// Code généré localement par MiniMDE',
    `// ${new Date().toLocaleString('fr-FR')}`,
    '// ============================================',
    '',
  ];

  if (model.entities.length === 0) {
    lines.push('// Aucune entité dans le modèle.');
    return lines.join('\n');
  }

  for (const entity of model.entities) {
    // Interface
    lines.push(`export interface ${entity.name} {`);
    if (entity.attributes.length === 0) {
      lines.push('  // aucun attribut');
    } else {
      for (const a of entity.attributes) {
        lines.push(`  ${a.name}: ${tsType(a.type)};`);
      }
    }
    lines.push('}', '');

    // Classe
    lines.push(`export class ${entity.name}Model {`);
    if (entity.attributes.length === 0) {
      lines.push('  constructor() {}');
    } else {
      lines.push('  constructor(');
      entity.attributes.forEach((a: MAttribute, i: number) => {
        const comma = i < entity.attributes.length - 1 ? ',' : '';
        lines.push(`    public ${a.name}: ${tsType(a.type)}${comma}`);
      });
      lines.push('  ) {}');
    }
    lines.push('}', '');
  }

  if (model.relations.length > 0) {
    lines.push('// Relations');
    for (const rel of model.relations) {
      const src = model.entities.find((e) => e.id === rel.sourceId);
      const tgt = model.entities.find((e) => e.id === rel.targetId);
      if (src && tgt) lines.push(`// ${src.name} → ${tgt.name}`);
    }
  }

  return lines.join('\n');
}
