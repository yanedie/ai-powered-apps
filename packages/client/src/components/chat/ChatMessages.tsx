import ReactMarkdown from 'react-markdown';
import { useEffect, useRef, type ClipboardEvent } from 'react';

export type Message = {
  role: 'user' | 'assistant';
  content: string;
};

// Use `Props` name inside component file for better clarity
type Props = {
  messages: Message[];
};

const ChatMessages = ({ messages }: Props) => {
  const lastMsgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    lastMsgRef.current?.scrollIntoView({ behavior: 'smooth' });
  });

  // Specify HTMLParagraphElement to improves type inference and IntelliSense support
  const onCopyMessage = (e: ClipboardEvent<HTMLParagraphElement>) => {
    const selection = window.getSelection()?.toString().trim();
    if (selection) {
      e.preventDefault();
      e.clipboardData.setData('text/plain', selection);
    }
  };

  return (
    <>
      {messages.map((msg, index) => (
        <div
          key={index}
          className={`px-3 py-1 rounded-xl max-w-md ${msg.role === 'user' ? 'bg-blue-600 text-white self-end' : 'bg-gray-100 text-black self-start'}`}
          onCopy={onCopyMessage}
          ref={index === messages.length - 1 ? lastMsgRef : null}
        >
          <ReactMarkdown>{msg.content}</ReactMarkdown>
        </div>
      ))}
    </>
  );
};

export default ChatMessages;
