import { useRef, useState, type KeyboardEvent } from 'react';
import axios from 'axios';
import { FaArrowUp } from 'react-icons/fa';
import { Button } from '../ui/button';
import { useForm } from 'react-hook-form';
import ChatMessages, { type Message } from './ChatMessages';
import TypingIndicator from './TypingIndicator';

type FormData = {
  prompt: string;
};

type ChatResponse = {
  message: string;
};

const Chatbox = () => {
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState('');
  const conversationId = useRef(crypto.randomUUID());
  const { register, handleSubmit, reset, formState } = useForm<FormData>();

  const onSubmit = async ({ prompt }: FormData) => {
    try {
      {
        // Use arrow function to update state based on latest state
        // otherwise, the messages array may not include the most recent messages
        setMessages((prev) => [...prev, { role: 'user', content: prompt }]);
        setIsBotTyping(true);
        setError('');
        reset({ prompt: '' }); // Should specify the field to reset

        const { data } = await axios.post<ChatResponse>('/api/chat', {
          prompt,
          conversationId: conversationId.current,
        });
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: data.message },
        ]);
      }
    } catch (error) {
      console.error('Error fetching chat response:', error);
      setError('Failed to get response from the server. Please try again.');
    } finally {
      setIsBotTyping(false);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(onSubmit)();
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-col flex-1 gap-3 mb-10 overflow-y-auto">
        <ChatMessages messages={messages} />
        {isBotTyping && <TypingIndicator />}
        {error && <div className="text-red-500">{error}</div>}
      </div>
      <form
        className="flex flex-col gap-2 items-end border-2 p-4 rounded-3xl"
        onSubmit={handleSubmit(onSubmit)}
        onKeyDown={onKeyDown}
      >
        <textarea
          {...register('prompt', {
            required: true,
            // Custom validation to ensure non-empty input
            validate: (value) => value.trim().length > 0,
          })}
          placeholder="Ask anything"
          className="w-full border-0 focus:outline-0 resize-none"
          maxLength={1000}
          autoFocus
        />
        <Button className="rounded-full w-9 h-9" disabled={!formState.isValid}>
          <FaArrowUp />
        </Button>
      </form>
    </div>
  );
};

export default Chatbox;
