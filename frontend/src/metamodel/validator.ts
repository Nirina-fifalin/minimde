import { MModel, ValidationResult, ATTRIBUTE_TYPES } from './types';

export function validateModel(model: MModel): ValidationResult {
  const errors: string[] = [];
  const entityIds = new Set<string>();

  for (const entity of model.entities) {
    if (!entity.name?.trim()) {
      errors.push(`Une entité (id: ${entity.id}) est sans nom.`);
    }
    if (entityIds.has(entity.id)) {
      errors.push(`ID dupliqué: "${entity.id}".`);
    }
    entityIds.add(entity.id);

    for (const attr of entity.attributes) {
      if (!attr.name?.trim()) {
        errors.push(`Attribut sans nom dans "${entity.name}".`);
      }
      if (!ATTRIBUTE_TYPES.includes(attr.type)) {
        errors.push(
          `Type invalide "${attr.type}" pour "${attr.name}" dans "${entity.name}".`,
        );
      }
    }
  }

  for (const rel of model.relations) {
    if (!entityIds.has(rel.sourceId)) {
      errors.push(`Relation "${rel.id}": source introuvable.`);
    }
    if (!entityIds.has(rel.targetId)) {
      errors.push(`Relation "${rel.id}": cible introuvable.`);
    }
  }

  return { valid: errors.length === 0, errors };
}
