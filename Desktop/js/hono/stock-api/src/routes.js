import { createRoute, z } from '@hono/zod-openapi';
import {
  InscriptionSchema, ConnexionSchema, TokenSchema, UtilisateurSchema,
  CategorieSchema, CreerCategorieSchema,
  ProduitSchema, ModifierProduitSchema,
  CreerProduitFormSchema, RemplacerPhotoFormSchema,
  IdParamSchema, ErreurSchema
} from './schemas.js';


// ---- Auth ----


export const inscrireRoute = createRoute({
  method: 'post',
  path: '/auth/register',
  tags: ['Auth'],
  summary: 'Créer un compte',
  request: { body: { content: { 'application/json': { schema: InscriptionSchema } } } },
  responses: {
    201: { description: 'Compte créé', content: { 'application/json': { schema: UtilisateurSchema } } },
    409: { description: 'Email déjà utilisé', content: { 'application/json': { schema: ErreurSchema } } },
  },
});


export const connecterRoute = createRoute({
  method: 'post',
  path: '/auth/login',
  tags: ['Auth'],
  summary: 'Se connecter et obtenir un token',
  request: { body: { content: { 'application/json': { schema: ConnexionSchema } } } },
  responses: {
    200: { description: 'Connexion réussie', content: { 'application/json': { schema: TokenSchema } } },
    401: { description: 'Identifiants invalides', content: { 'application/json': { schema: ErreurSchema } } },
  },
});


// ---- Catégories (protégées) ----


export const listerCategoriesRoute = createRoute({
  method: 'get', path: '/categories', tags: ['Catégories'],
  summary: 'Liste les catégories', security: [{ Bearer: [] }],
  responses: {
    200: { description: 'Liste', content: { 'application/json': { schema: z.array(CategorieSchema) } } },
  },
});


export const creerCategorieRoute = createRoute({
  method: 'post', path: '/categories', tags: ['Catégories'],
  summary: 'Créer une catégorie', security: [{ Bearer: [] }],
  request: { body: { content: { 'application/json': { schema: CreerCategorieSchema } } } },
  responses: {
    201: { description: 'Catégorie créée', content: { 'application/json': { schema: CategorieSchema } } },
  },
});


export const modifierCategorieRoute = createRoute({
  method: 'put', path: '/categories/{id}', tags: ['Catégories'],
  summary: 'Modifier une catégorie', security: [{ Bearer: [] }],
  request: {
    params: IdParamSchema,
    body: { content: { 'application/json': { schema: CreerCategorieSchema } } },
  },
  responses: {
    200: { description: 'Catégorie modifiée', content: { 'application/json': { schema: CategorieSchema } } },
    404: { description: 'Catégorie introuvable', content: { 'application/json': { schema: ErreurSchema } } },
  },
});


export const supprimerCategorieRoute = createRoute({
  method: 'delete', path: '/categories/{id}', tags: ['Catégories'],
  summary: 'Supprimer une catégorie', security: [{ Bearer: [] }],
  request: { params: IdParamSchema },
  responses: {
    200: { description: 'Catégorie supprimée', content: { 'application/json': { schema: CategorieSchema } } },
    404: { description: 'Catégorie introuvable', content: { 'application/json': { schema: ErreurSchema } } },
  },
});


// ---- Produits (protégées) ----


export const listerProduitsRoute = createRoute({
  method: 'get', path: '/produits', tags: ['Produits'],
  summary: 'Liste les produits', security: [{ Bearer: [] }],
  responses: {
    200: { description: 'Liste', content: { 'application/json': { schema: z.array(ProduitSchema) } } },
  },
});


export const detailProduitRoute = createRoute({
  method: 'get', path: '/produits/{id}', tags: ['Produits'],
  summary: "Détail d'un produit", security: [{ Bearer: [] }],
  request: { params: IdParamSchema },
  responses: {
    200: { description: 'Produit trouvé', content: { 'application/json': { schema: ProduitSchema } } },
    404: { description: 'Produit introuvable', content: { 'application/json': { schema: ErreurSchema } } },
  },
});


export const creerProduitRoute = createRoute({
  method: 'post', path: '/produits', tags: ['Produits'],
  summary: 'Créer un produit (avec photo)', security: [{ Bearer: [] }],
  request: {
    body: {
      content: {
        'multipart/form-data': { schema: CreerProduitFormSchema },
      },
    },
  },
  responses: {
    201: { description: 'Produit créé', content: { 'application/json': { schema: ProduitSchema } } },
  },
});


export const modifierProduitRoute = createRoute({
  method: 'patch', path: '/produits/{id}', tags: ['Produits'],
  summary: 'Modifier libellé / prix / catégorie', security: [{ Bearer: [] }],
  request: {
    params: IdParamSchema,
    body: { content: { 'application/json': { schema: ModifierProduitSchema } } },
  },
  responses: {
    200: { description: 'Produit modifié', content: { 'application/json': { schema: ProduitSchema } } },
    404: { description: 'Produit introuvable', content: { 'application/json': { schema: ErreurSchema } } },
  },
});


export const remplacerPhotoRoute = createRoute({
  method: 'post', path: '/produits/{id}/photo', tags: ['Produits'],
  summary: "Remplacer la photo d'un produit", security: [{ Bearer: [] }],
  request: {
    params: IdParamSchema,
    body: {
      content: {
        'multipart/form-data': { schema: RemplacerPhotoFormSchema },
      },
    },
  },
  responses: {
    200: { description: 'Photo mise à jour', content: { 'application/json': { schema: ProduitSchema } } },
    404: { description: 'Produit introuvable', content: { 'application/json': { schema: ErreurSchema } } },
  },
});


export const supprimerProduitRoute = createRoute({
  method: 'delete', path: '/produits/{id}', tags: ['Produits'],
  summary: 'Supprimer un produit', security: [{ Bearer: [] }],
  request: { params: IdParamSchema },
  responses: {
    200: { description: 'Produit supprimé', content: { 'application/json': { schema: ProduitSchema } } },
    404: { description: 'Produit introuvable', content: { 'application/json': { schema: ErreurSchema } } },
  },
});
