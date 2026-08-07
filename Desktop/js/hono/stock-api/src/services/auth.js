import bcrypt from 'bcryptjs';
import { sign } from 'hono/jwt';
import { db } from '../db/client.js';
import { usersTable } from '../db/schema.js';
import { eq } from 'drizzle-orm';
import 'dotenv/config';


const JWT_SECRET = process.env.JWT_SECRET;


export async function inscrire(nom, email, motDePasse) {
  const [existant] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email));


  if (existant) {
    throw new Error('EMAIL_DEJA_UTILISE');
  }


  const hash = await bcrypt.hash(motDePasse, 10);


  const [user] = await db
    .insert(usersTable)
    .values({ nom, email, motDePasse: hash })
    .returning({
      id: usersTable.id,
      nom: usersTable.nom,
      email: usersTable.email,
    });


  return user;
}


export async function connecter(email, motDePasse) {
  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email));


  if (!user) {
    throw new Error('IDENTIFIANTS_INVALIDES');
  }


  const motDePasseValide = await bcrypt.compare(motDePasse, user.motDePasse);
  if (!motDePasseValide) {
    throw new Error('IDENTIFIANTS_INVALIDES');
  }


  const payload = {
    sub: user.id,
    email: user.email,
    exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24,
  };
  const token = await sign(payload, JWT_SECRET);


  return {
    token,
    user: { id: user.id, nom: user.nom, email: user.email },
  };
}
