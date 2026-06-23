export interface ChannelResponse {
  id: number;
  name: string;
  description: string;
  type: 'PUBLIC' | 'PRIVATE' | 'DM';
  createdAt: string;
}

export interface CreateChannelRequest {
  name: string;
  description: string;
  type: 'PUBLIC' | 'PRIVATE';
}
