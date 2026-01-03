import { type KeyboardEvent } from 'react';
import { FaArrowUp } from 'react-icons/fa';
import { Button } from '../ui/button';
import { useForm } from 'react-hook-form';

export type ChatFormData = {
  prompt: string;
};

type Props = {
  onSubmit: (data: ChatFormData) => void;
};

const ChatInput = ({ onSubmit }: Props) => {
  const { register, handleSubmit, reset, formState } = useForm<ChatFormData>();

  const handleKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleFormSubmit();
    }
  };

  const handleFormSubmit = handleSubmit((data) => {
    reset({ prompt: '' });
    onSubmit(data);
  });

  return (
    <form
      className="flex flex-col gap-2 items-end border-2 p-4 rounded-3xl"
      onSubmit={handleFormSubmit}
      onKeyDown={handleKeyDown}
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
  );
};

export default ChatInput;
