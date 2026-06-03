# MiniMDE — Model Driven Engineering Editor

> Un éditeur IDM minimaliste inspiré de Visual Paradigm.
> Frontend Next.js 15 + Backend NestJS, architecture feature-based.

---

## Structure du projet

```
minimde/
├── backend/                         # NestJS (port 4000)
│   └── src/
│       ├── main.ts
│       ├── app.module.ts
│       ├── metamodel/               # Définition + validation du métamodèle
│       │   ├── metamodel.types.ts
│       │   ├── metamodel.service.ts
│       │   └── metamodel.module.ts
│       ├── storage/                 # Stockage en mémoire
│       │   ├── storage.service.ts
│       │   └── storage.module.ts
│       ├── editor/                  # CRUD entités + relations
│       │   ├── editor.controller.ts
│       │   ├── editor.service.ts
│       │   └── editor.module.ts
│       └── generator/               # Génération TypeScript
│           ├── generator.controller.ts
│           ├── generator.service.ts
│           └── generator.module.ts
│
└── frontend/                        # Next.js 15 (port 3000)
    └── src/
        ├── app/
        │   ├── layout.tsx
        │   ├── page.tsx
        │   └── globals.css
        ├── metamodel/               # Types + validation client
        │   ├── types.ts
        │   └── validator.ts
        ├── storage/                 # API calls + export JSON
        │   └── modelStorage.ts
        ├── generator/               # Appel API générateur
        │   └── typescript.ts
        └── editor/                  # Feature éditeur
            ├── hooks/
            │   └── useEditor.ts
            └── components/
                ├── EditorCanvas.tsx
                ├── EntityNode.tsx
                ├── EntityModal.tsx
                ├── Toolbar.tsx
                ├── CodeModal.tsx
                ├── ValidationPanel.tsx
                └── localGenerator.ts
```

---

## Installation & Démarrage

### Prérequis
- Node.js 18+
- npm 9+

### 1. Backend (NestJS)
```bash
cd backend
npm install
npm run start:dev
# → http://localhost:4000/api
```

### 2. Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
# → http://localhost:3000
```

---

## Fonctionnalités

| Feature | Description |
|---|---|
| **Entités** | Créer/modifier/supprimer des entités avec attributs typés |
| **Relations** | Glisser d'un handle vers un autre pour créer une relation |
| **Édition** | Boutons edit/delete sur chaque nœud |
| **Suppression** | Touche `Delete` ou bouton poubelle |
| **Zoom** | Scroll souris, pinch, boutons de contrôle |
| **Sauvegarde** | POST vers NestJS (en mémoire) |
| **Export JSON** | Télécharger le modèle au format JSON |
| **Génération TS** | Interfaces + Classes TypeScript |
| **Validation** | Côté client ET backend |
| **MiniMap** | Navigation miniature |

---

## API Backend

| Méthode | Route | Description |
|---|---|---|
| GET | `/api/editor/model` | Récupérer le modèle en mémoire |
| POST | `/api/editor/model` | Sauvegarder et valider le modèle |
| POST | `/api/editor/entity` | Ajouter une entité |
| PUT | `/api/editor/entity/:id` | Modifier une entité |
| DELETE | `/api/editor/entity/:id` | Supprimer une entité + ses relations |
| POST | `/api/editor/relation` | Ajouter une relation |
| DELETE | `/api/editor/relation/:id` | Supprimer une relation |
| POST | `/api/editor/validate` | Valider un modèle |
| POST | `/api/generator/typescript` | Générer le code TypeScript |

---

## Métamodèle

```
Model
  ├── entities: Entity[]
  └── relations: Relation[]

Entity
  ├── id: string
  ├── name: string
  ├── attributes: Attribute[]
  └── position?: {x, y}

Attribute
  ├── name: string
  └── type: 'string' | 'number' | 'boolean' | 'Date' | 'any'

Relation
  ├── id: string
  ├── sourceId: string  → Entity.id
  ├── targetId: string  → Entity.id
  └── label?: string
```

## Exemple de modèle JSON exporté

```json
{
  "entities": [
    {
      "name": "User",
      "attributes": [
        { "name": "email", "type": "string" },
        { "name": "age", "type": "number" }
      ]
    },
    {
      "name": "Order",
      "attributes": [
        { "name": "createdAt", "type": "Date" },
        { "name": "total", "type": "number" }
      ]
    }
  ],
  "relations": [
    { "source": "entity-1", "target": "entity-2", "label": "passes" }
  ]
}
```

## Code TypeScript généré

```typescript
// Code généré automatiquement par MiniMDE

export interface User {
  email: string;
  age: number;
}

export class UserModel {
  constructor(
    public email: string,
    public age: number
  ) {}
}

export interface Order {
  createdAt: Date;
  total: number;
}

export class OrderModel {
  constructor(
    public createdAt: Date,
    public total: number
  ) {}
}
```

---

## Notes techniques

- **Pas de base de données** : tout est en mémoire côté NestJS (redémarrage = reset)
- **Pas d'authentification** : projet éducatif
- **Fallback local** : si le backend est hors ligne, la génération TypeScript s'effectue côté client
- **React Flow** : gère le drag & drop, zoom, connexions et suppression via `Delete`
