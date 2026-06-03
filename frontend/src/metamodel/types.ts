// Métamodèle MiniMDE — types partagés frontend/backend

export type AttributeType = 'string' | 'number' | 'boolean' | 'Date' | 'any';

export type Cardinality = '1..1' | '0..1' | '1..*' | '0..*';

export const ATTRIBUTE_TYPES: AttributeType[] = ['string', 'number', 'boolean', 'Date', 'any'];

export const ATTRIBUTE_TYPE_COLORS: Record<AttributeType, string> = {
  string: '#34d399',
  number: '#60a5fa',
  boolean: '#fbbf24',
  Date: '#a78bfa',
  any: '#9ca3af',
};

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
