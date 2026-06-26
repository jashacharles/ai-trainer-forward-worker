import { Message } from '@aws-sdk/client-sqs';

export async function handleJob(message: Message): Promise<Message | undefined> {
  const body = message.Body ? JSON.parse(message.Body) : null;
  console.log('[job.handler] message:', JSON.stringify({ messageId: message.MessageId, attributes: message.Attributes, body }, null, 2));

  // TODO: dispatch to specific task logic based on body.type

  return message;
}
