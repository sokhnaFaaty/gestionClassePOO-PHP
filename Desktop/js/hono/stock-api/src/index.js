app.use('/categories/*', authMiddleware);
 app.use('/produits/*', authMiddleware);
 import { OpenAPIHono } from '@hono/zod-openapi';
import { swaggerUI } from '@hono/swagger-ui';
import { serve } from '@hono/node-server';


import * as authService from './services/auth.js';
import * as categoriesService from './services/categories.js';
import * as produitsService from './services/produits.js';
import { authMiddleware } from './middlewares/auth.js';
import {
  inscrireRoute, connecterRoute,
  listerCategoriesRoute, creerCategorieRoute, modifierCategorieRoute, supprimerCategorieRoute,
  listerProduitsRoute, detailProduitRoute, creerProduitRoute,
  modifierProduitRoute, remplacerPhotoRoute, supprimerProduitRoute
} from './routes.js';


const app = new OpenAPIHono();


app.openAPIRegistry.registerComponent('securitySchemes', 'Bearer', {
  type: 'http', scheme: 'bearer', bearerFormat: 'JWT',
});


// ---- Auth (public) ----


app.openapi(inscrireRoute, async (c) => {
  const { nom, email, motDePasse } = c.req.valid('json');
  try {
    const user = await authService.inscrire(nom, email, motDePasse);
    return c.json(user, 201);
  } catch (e) {
    return c.json({ erreur: 'Cet email est déjà utilisé.' }, 409);
  }
});


app.openapi(connecterRoute, async (c) => {
  const { email, motDePasse } = c.req.valid('json');
  try {
    const resultat = await authService.connecter(email, motDePasse);
    return c.json(resultat, 200);
  } catch (e) {
    return c.json({ erreur: 'Email ou mot de passe incorrect.' }, 401);
  }
});


// ---- Protection : tout ce qui suit exige un Bearer token ----


app.use('/categories/*', authMiddleware);
app.use('/produits/*', authMiddleware);


// ---- Catégories ----


app.openapi(listerCategoriesRoute, async (c) => {
  return c.json(await categoriesService.listerCategories());
});


app.openapi(creerCategorieRoute, async (c) => {
  const { libelle } = c.req.valid('json');
  return c.json(await categoriesService.creerCategorie(libelle), 201);
});


app.openapi(modifierCategorieRoute, async (c) => {
  const { id } = c.req.valid('param');
  const { libelle } = c.req.valid('json');


  const existante = await categoriesService.trouverCategorie(id);
  if (!existante) {
    return c.json({ erreur: `Aucune catégorie avec l'id ${id}.` }, 404);
  }
  return c.json(await categoriesService.modifierCategorie(id, libelle));
});


app.openapi(supprimerCategorieRoute, async (c) => {
  const { id } = c.req.valid('param');


  const existante = await categoriesService.trouverCategorie(id);
  if (!existante) {
    return c.json({ erreur: `Aucune catégorie avec l'id ${id}.` }, 404);
  }
  return c.json(await categoriesService.supprimerCategorie(id));
});


// ---- Produits ----


app.openapi(listerProduitsRoute, async (c) => {
  return c.json(await produitsService.listerProduits());
});


app.openapi(detailProduitRoute, async (c) => {
  const { id } = c.req.valid('param');
  const produit = await produitsService.trouverProduit(id);
  if (!produit) {
    return c.json({ erreur: `Aucun produit avec l'id ${id}.` }, 404);
  }
  return c.json(produit);
});


app.openapi(creerProduitRoute, async (c) => {
  const { libelle, prixUnitaire, categorieId, photo } = c.req.valid('form');


  const produit = await produitsService.creerProduit({
    libelle,
    prixUnitaire,
    categorieId,
    fichierPhoto: photo ?? null,
  });


  return c.json(produit, 201);
});


app.openapi(modifierProduitRoute, async (c) => {
  const { id } = c.req.valid('param');
  const donnees = c.req.valid('json');


  const existant = await produitsService.trouverProduit(id);
  if (!existant) {
    return c.json({ erreur: `Aucun produit avec l'id ${id}.` }, 404);
  }
  return c.json(await produitsService.modifierProduit(id, donnees));
});


app.openapi(remplacerPhotoRoute, async (c) => {
  const { id } = c.req.valid('param');
  const { photo } = c.req.valid('form');


  const existant = await produitsService.trouverProduit(id);
  if (!existant) {
    return c.json({ erreur: `Aucun produit avec l'id ${id}.` }, 404);
  }


  const produit = await produitsService.remplacerPhoto(id, photo);
  return c.json(produit);
});


app.openapi(supprimerProduitRoute, async (c) => {
  const { id } = c.req.valid('param');


  const existant = await produitsService.trouverProduit(id);
  if (!existant) {
    return c.json({ erreur: `Aucun produit avec l'id ${id}.` }, 404);
  }
  return c.json(await produitsService.supprimerProduit(id));
});
app.doc('/doc', {
  openapi: '3.0.0',
  info: { title: 'API Gestion de stock', version: '1.0.0' },
});
app.get('/ui', swaggerUI({ url: '/doc' }));


serve({ fetch: app.fetch, port: 3000 });
console.log('Serveur sur http://localhost:3000/ui');

