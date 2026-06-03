import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { StorageService } from '../storage/storage.service';
import { MetamodelService } from '../metamodel/metamodel.service';
import { MEntity, MModel, MRelation } from '../metamodel/metamodel.types';

@Injectable()
export class EditorService {
  constructor(
    private readonly storage: StorageService,
    private readonly metamodel: MetamodelService,
  ) {}

  getModel(): MModel {
    return this.storage.getModel();
  }

  saveModel(model: MModel): MModel {
    const result = this.metamodel.validate(model);
    if (!result.valid) {
      throw new BadRequestException({ message: 'Modèle invalide', errors: result.errors });
    }
    return this.storage.saveModel(model);
  }

  addEntity(entity: MEntity): MModel {
    const model = this.storage.getModel();
    const exists = model.entities.find((e) => e.id === entity.id);
    if (exists) throw new BadRequestException(`L'entité "${entity.id}" existe déjà.`);
    model.entities.push(entity);
    return this.storage.saveModel(model);
  }

  updateEntity(id: string, updated: MEntity): MModel {
    const model = this.storage.getModel();
    const idx = model.entities.findIndex((e) => e.id === id);
    if (idx === -1) throw new NotFoundException(`Entité "${id}" introuvable.`);
    model.entities[idx] = { ...updated, id };
    return this.storage.saveModel(model);
  }

  deleteEntity(id: string): MModel {
    const model = this.storage.getModel();
    model.entities = model.entities.filter((e) => e.id !== id);
    model.relations = model.relations.filter((r) => r.sourceId !== id && r.targetId !== id);
    return this.storage.saveModel(model);
  }

  addRelation(relation: MRelation): MModel {
    const model = this.storage.getModel();
    const src = model.entities.find((e) => e.id === relation.sourceId);
    const tgt = model.entities.find((e) => e.id === relation.targetId);
    if (!src) throw new BadRequestException(`Source "${relation.sourceId}" introuvable.`);
    if (!tgt) throw new BadRequestException(`Cible "${relation.targetId}" introuvable.`);
    model.relations.push(relation);
    return this.storage.saveModel(model);
  }

  deleteRelation(id: string): MModel {
    const model = this.storage.getModel();
    model.relations = model.relations.filter((r) => r.id !== id);
    return this.storage.saveModel(model);
  }

  validate(model: MModel) {
    return this.metamodel.validate(model);
  }
}
