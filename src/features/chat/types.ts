export interface MessageResponse {
  id: number;
  content: string;
  channelId: number;
  userId: number;
  authorDisplayName: string;
  createdAt: string;
}

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}
