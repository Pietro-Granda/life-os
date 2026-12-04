import Fastify from 'fastify';

// Costruisce l'app senza avviarla: così i test possono usarla senza aprire porte.
export function buildApp(options: { logger?: boolean } = {}) {
  const app = Fastify({ logger: options.logger ?? false });

  // Rotta di controllo: serve a sapere se il server è vivo.
  app.get('/health', async () => ({ status: 'ok' }));

  return app;
}