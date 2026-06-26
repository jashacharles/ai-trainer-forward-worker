import { createConsumer } from './consumer';

const consumer = createConsumer();

consumer.start();
console.log('[worker] polling started');

function shutdown() {
  console.log('[worker] shutting down...');
  consumer.stop();
  process.exit(0);
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
