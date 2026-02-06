import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CounterStore {
  private countSignal = signal<number>(0);

  //read
  countX = this.countSignal.asReadonly();

  //update
  increment() {
    this.countSignal.update((v) => v + 1);
  }

  // set
  setCount(val: number) {
    this.countSignal.set(val);
  }
}
