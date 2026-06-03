export type AttributeType = 'string' | 'number' | 'boolean' | 'Date' | 'any';

export interface MAttribute {
  name: string;
  type: AttributeType;
}

export interface MEntity {
  id: string;
  name: string;
  attributes: MAttribute[];
  position?: { x: number; y: number };
}

export interface MRelation {
  id: string;
  sourceId: string;
  targetId: string;
  label?: string;
}

export interface MModel {
  entities: MEntity[];
  relations: MRelation[];
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}
