import { counterType } from '@/types';

export interface CounterInterface {
  counter: counterType;
  setCounter: () => void;
}
