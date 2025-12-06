export class CreateMessageDto {
  content: string;
  attachments?: string;
  channelId: string;
  authorId: string;
}