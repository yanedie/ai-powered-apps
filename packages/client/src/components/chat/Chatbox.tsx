import { useRef, useState } from 'react';
import axios from 'axios';
import ChatMessages, { type Message } from './ChatMessages';
import TypingIndicator from './TypingIndicator';
import ChatInput, { type ChatFormData } from './ChatInput';
import popSound from '@/assets/sounds/pop.mp3';
import notificationSound from '@/assets/sounds/notification.mp3';

const popAudio = new Audio(popSound);
popAudio.volume = 0.2;

const notificationAudio = new Audio(notificationSound);
notificationAudio.volume = 0.2;

type ChatResponse = {
  message: string;
};

const Chatbox = () => {
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState('');
  const conversationId = useRef(crypto.randomUUID());

  const onSubmit = async ({ prompt }: ChatFormData) => {
    try {
      {
        // Use arrow function to update state based on latest state
        // otherwise, the messages array may not include the most recent messages
        setMessages((prev) => [...prev, { role: 'user', content: prompt }]);
        popAudio.play();
        setIsBotTyping(true);
        setError('');

        const { data } = await axios.post<ChatResponse>('/api/chat', {
          prompt,
          conversationId: conversationId.current,
        });

        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: data.message },
        ]);
        notificationAudio.play();
      }
    } catch (error) {
      console.error('Error fetching chat response:', error);
      setError('Failed to get response from the server. Please try again.');
    } finally {
      setIsBotTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-col flex-1 gap-3 mb-10 overflow-y-auto">
        <ChatMessages messages={messages} />
        {isBotTyping && <TypingIndicator />}
        {error && <div className="text-red-500">{error}</div>}
      </div>
      <ChatInput onSubmit={onSubmit} />
    </div>
  );
};

export default Chatbox;
