import { Injectable } from '@nestjs/common';
import { MModel } from '../metamodel/metamodel.types';

@Injectable()
export class StorageService {
  private model: MModel = { entities: [], relations: [] };

  getModel(): MModel {
    return this.model;
  }

  saveModel(model: MModel): MModel {
    this.model = model;
    return this.model;
  }

  resetModel(): void {
    this.model = { entities: [], relations: [] };
  }
}
