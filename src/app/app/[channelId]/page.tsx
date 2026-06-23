'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { ChatContainer } from '@/features/chat';

export default function ChannelPage() {
  const params = useParams();
  const channelId = params.channelId as string;

  return <ChatContainer channelId={channelId} />;
}
