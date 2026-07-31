import { CounterInterface } from '@/interface';
import { create } from 'zustand';

export const useCounterStore = create<CounterInterface>((set) => ({
  counter: 0,
  setCounter: () => set((state) => ({ counter: state.counter + 1 })),
}));
