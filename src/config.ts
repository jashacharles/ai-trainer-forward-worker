import 'dotenv/config';

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) throw new Error(`Missing required env var: ${key}`);
  return value;
}

export const config = {
  aws: {
    region: process.env.AWS_REGION ?? 'us-east-1',
    accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? 'test',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? 'test',
    endpoint: process.env.SQS_ENDPOINT ?? 'http://localhost:4566',
  },
  sqs: {
    queueUrl: requireEnv('SQS_QUEUE_URL'),
    batchSize: 1,
    pollingWaitTimeMs: 0,
  },
};
