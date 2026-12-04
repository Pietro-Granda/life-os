import { buildApp } from './app.js';
import { loadConfig } from './core/config.js';

const config = loadConfig();
const app = buildApp({ logger: true });

try {
  await app.listen({ host: config.HOST, port: config.PORT });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}