import { z } from 'zod';

// Le impostazioni arrivano dall'ambiente e vengono validate subito:
// se qualcosa è sbagliato, il programma si ferma con un messaggio chiaro.
const envSchema = z.object({
  // 127.0.0.1 = raggiungibile solo da questo computer (regola di sicurezza)
  HOST: z.string().default('127.0.0.1'),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
});

export type Config = z.infer<typeof envSchema>;

export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  const result = envSchema.safeParse(env);
  if (!result.success) {
    const problems = result.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    throw new Error(`Configurazione non valida -> ${problems}`);
  }
  return result.data;
}