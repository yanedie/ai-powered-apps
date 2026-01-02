import { useRef, type KeyboardEvent } from 'react';
import axios from 'axios';
import { FaArrowUp } from 'react-icons/fa';
import { Button } from './ui/button';
import { useForm } from 'react-hook-form';

type FormData = {
  prompt: string;
};

const Chatbox = () => {
  const conversationId = useRef(crypto.randomUUID());
  const { register, handleSubmit, reset, formState } = useForm<FormData>();

  const onSubmit = async ({ prompt }: FormData) => {
    reset();
    const { data } = await axios.post('/api/chat', {
      prompt,
      conversationId: conversationId.current,
    });
    console.log(data);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(onSubmit)();
    }
  };

  return (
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
      />
      <Button className="rounded-full w-9 h-9" disabled={!formState.isValid}>
        <FaArrowUp />
      </Button>
    </form>
  );
};

export default Chatbox;
