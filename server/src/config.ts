import { z } from "zod";

const schema = z.object({
  NODE_ENV: z.string().default("development"),
  PORT: z.coerce.number().default(4000),
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(32, "JWT_SECRET doit faire au moins 32 caractères"),
  PI_API_KEY: z.string().min(1),
  CLIENT_ORIGIN: z.string().min(1),
  PI_VALIDATION_KEY: z.string().default(""),
  // En-têtes de sécurité stricts (CSP) : actifs seulement si STRICT_HEADERS=1. Par défaut : désactivés.
  // Texte du réseau affiché sur les reçus.
  PI_NETWORK_LABEL: z.string().default("Pi Network"),
  STRICT_HEADERS: z.string().default(""),
  // Plafond de sécurité d'un paiement, en Pi (à adapter aux vrais tarifs).
  PI_MAX_PAYMENT: z.coerce.number().positive().default(10),
});

const parsed = schema.safeParse(process.env);
if (!parsed.success) {
  console.error("Configuration invalide :", parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const config = parsed.data;
