import { z } from '@hono/zod-openapi';
// ---- Auth ----


export const InscriptionSchema = z.object({
  nom: z.string().min(1),
  email: z.string().email(),
  motDePasse: z.string().min(6, 'Minimum 6 caractères'),
}).openapi('Inscription');


export const ConnexionSchema = z.object({
  email: z.string().email(),
  motDePasse: z.string(),
}).openapi('Connexion');


export const UtilisateurSchema = z.object({
  id: z.number(),
  nom: z.string(),
  email: z.string(),
}).openapi('Utilisateur');


export const TokenSchema = z.object({
  token: z.string(),
  user: UtilisateurSchema,
}).openapi('Token');


// ---- Catégorie ----


export const CategorieSchema = z.object({
  id: z.number(),
  libelle: z.string(),
}).openapi('Categorie');


export const CreerCategorieSchema = z.object({
  libelle: z.string().min(1),
}).openapi('CreerCategorie');


// ---- Produit ----


export const ProduitSchema = z.object({
  id: z.number(),
  libelle: z.string(),
  prixUnitaire: z.string(),
  photoUrl: z.string().nullable(),
  categorieId: z.number(),
}).openapi('Produit');


export const ModifierProduitSchema = z.object({
  libelle: z.string().min(1).optional(),
  prixUnitaire: z.string().optional(),
  categorieId: z.number().optional(),
}).openapi('ModifierProduit');


// Schéma réutilisable pour un champ fichier dans un formulaire multipart
export const FileSchema = z
  .custom((val) => val instanceof File, 'Un fichier est requis')
  .openapi({ type: 'string', format: 'binary' });


export const CreerProduitFormSchema = z.object({
  libelle: z.string().min(1),
  prixUnitaire: z.string(),
  categorieId: z.coerce.number(),
  photo: FileSchema.optional(),
}).openapi('CreerProduitForm');


export const RemplacerPhotoFormSchema = z.object({
  photo: FileSchema,
}).openapi('RemplacerPhotoForm');


// ---- Commun ----


export const IdParamSchema = z.object({
  id: z.coerce.number().openapi({ param: { name: 'id', in: 'path' } }),
});


export const ErreurSchema = z.object({
  erreur: z.string(),
}).openapi('Erreur');
