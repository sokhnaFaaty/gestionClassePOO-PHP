import { pgTable, serial, text, integer, numeric } from 'drizzle-orm/pg-core';


export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  motDePasse: text('mot_de_passe').notNull(),
  nom: text('nom').notNull(),
});


export const categoriesTable = pgTable('categories', {
  id: serial('id').primaryKey(),
  libelle: text('libelle').notNull(),
});


export const produitsTable = pgTable('produits', {
  id: serial('id').primaryKey(),
  libelle: text('libelle').notNull(),
  prixUnitaire: numeric('prix_unitaire').notNull(),
  photoUrl: text('photo_url'),
  categorieId: integer('categorie_id')
    .references(() => categoriesTable.id)
    .notNull(),
});
