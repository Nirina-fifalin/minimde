import { Injectable } from '@nestjs/common';
import { MModel, MEntity, MAttribute } from '../metamodel/metamodel.types';

@Injectable()
export class GeneratorService {
  generate(model: MModel): string {
    const blocks: string[] = [];

    blocks.push('// ============================================');
    blocks.push('// Code généré automatiquement par MiniMDE');
    blocks.push(`// Généré le : ${new Date().toLocaleString('fr-FR')}`);
    blocks.push('// ============================================');
    blocks.push('');

    if (model.entities.length === 0) {
      blocks.push('// Aucune entité dans le modèle.');
      return blocks.join('\n');
    }

    for (const entity of model.entities) {
      blocks.push(this.generateInterface(entity));
      blocks.push(this.generateClass(entity));
    }

    // Générer les types de relation si présents
    if (model.relations.length > 0) {
      blocks.push('// ============================================');
      blocks.push('// Relations');
      blocks.push('// ============================================');
      blocks.push('');
      for (const rel of model.relations) {
        const src = model.entities.find((e) => e.id === rel.sourceId);
        const tgt = model.entities.find((e) => e.id === rel.targetId);
        if (src && tgt) {
          const label = rel.label ? ` /* ${rel.label} */` : '';
          blocks.push(`// ${src.name} → ${tgt.name}${label}`);
        }
      }
      blocks.push('');
    }

    return blocks.join('\n');
  }

  private tsType(type: string): string {
    const map: Record<string, string> = {
      string: 'string',
      number: 'number',
      boolean: 'boolean',
      Date: 'Date',
      any: 'any',
    };
    return map[type] ?? 'any';
  }

  private generateInterface(entity: MEntity): string {
    const lines: string[] = [];
    lines.push(`export interface ${entity.name} {`);
    if (entity.attributes.length === 0) {
      lines.push('  // aucun attribut');
    } else {
      for (const a of entity.attributes) {
        lines.push(`  ${a.name}: ${this.tsType(a.type)};`);
      }
    }
    lines.push('}');
    lines.push('');
    return lines.join('\n');
  }

  private generateClass(entity: MEntity): string {
    const lines: string[] = [];
    lines.push(`export class ${entity.name}Model {`);
    if (entity.attributes.length === 0) {
      lines.push('  constructor() {}');
    } else {
      lines.push('  constructor(');
      entity.attributes.forEach((a: MAttribute, i: number) => {
        const comma = i < entity.attributes.length - 1 ? ',' : '';
        lines.push(`    public ${a.name}: ${this.tsType(a.type)}${comma}`);
      });
      lines.push('  ) {}');
    }
    lines.push('}');
    lines.push('');
    return lines.join('\n');
  }
}
