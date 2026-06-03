import { Injectable } from '@nestjs/common';
import { MModel, ValidationResult, AttributeType } from './metamodel.types';

const VALID_TYPES: AttributeType[] = ['string', 'number', 'boolean', 'Date', 'any'];

@Injectable()
export class MetamodelService {
  validate(model: MModel): ValidationResult {
    const errors: string[] = [];

    if (!model.entities || !Array.isArray(model.entities)) {
      errors.push('Le modèle doit contenir un tableau "entities".');
      return { valid: false, errors };
    }

    const entityIds = new Set<string>();

    for (const entity of model.entities) {
      if (!entity.id) errors.push('Une entité est sans identifiant.');
      if (!entity.name || entity.name.trim() === '') {
        errors.push(`L'entité "${entity.id}" n'a pas de nom.`);
      }
      if (entityIds.has(entity.id)) {
        errors.push(`ID dupliqué: "${entity.id}".`);
      }
      entityIds.add(entity.id);

      for (const attr of entity.attributes ?? []) {
        if (!attr.name || attr.name.trim() === '') {
          errors.push(`Un attribut de "${entity.name}" est sans nom.`);
        }
        if (!VALID_TYPES.includes(attr.type)) {
          errors.push(
            `Type invalide "${attr.type}" pour "${attr.name}" dans "${entity.name}". Valides: ${VALID_TYPES.join(', ')}.`,
          );
        }
      }
    }

    for (const relation of model.relations ?? []) {
      if (!entityIds.has(relation.sourceId)) {
        errors.push(`Relation "${relation.id}": source "${relation.sourceId}" introuvable.`);
      }
      if (!entityIds.has(relation.targetId)) {
        errors.push(`Relation "${relation.id}": cible "${relation.targetId}" introuvable.`);
      }
    }

    return { valid: errors.length === 0, errors };
  }
}
