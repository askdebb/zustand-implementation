'use client';

import { useCounterStore } from '@/store';
import { useEffect } from 'react';

export default function Home() {
  const { counter, setCounter } = useCounterStore();
  useEffect(() => {
    const handleIncrement = () => {
      setCounter();
    };
  }, []);
  return (
    <div className="space-y-3 flex justify-center items-center text-center flex-col w-1/2 mx-auto my-20">
      <p>Count: {counter}</p>
      <button
        className="border-2 w-1/2 flex justify-center items-center border-white p-1 cursor-pointer"
        onClick={() => setCounter()}
      >
        Increase
      </button>
    </div>
  );
}
