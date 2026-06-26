import { Consumer } from 'sqs-consumer';
import { SQSClient } from '@aws-sdk/client-sqs';
import { config } from './config';
import { handleJob } from './handlers/job.handler';

const sqs = new SQSClient({
  region: config.aws.region,
  endpoint: config.aws.endpoint,
  credentials: {
    accessKeyId: config.aws.accessKeyId,
    secretAccessKey: config.aws.secretAccessKey,
  },
});

export function createConsumer(): Consumer {
  const consumer = Consumer.create({
    queueUrl: config.sqs.queueUrl,
    batchSize: config.sqs.batchSize,
    pollingWaitTimeMs: config.sqs.pollingWaitTimeMs,
    sqs,
    handleMessage: handleJob,
  });

  consumer.on('error', (err) => {
    console.error('[consumer] error:', err.message);
  });

  consumer.on('processing_error', (err) => {
    console.error('[consumer] processing error:', err.message);
  });

  consumer.on('message_received', (msg) => {
    console.log('[consumer] message received:', msg.MessageId);
  });

  consumer.on('message_processed', (msg) => {
    console.log('[consumer] message processed:', msg.MessageId);
  });

  return consumer;
}
