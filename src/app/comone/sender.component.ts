import { Component, inject } from '@angular/core';
import { CounterStore } from '../counter-store';
@Component({
  selector: 'app-sender',
  template: `<button (click)="increase()">Increase</button>`,
})
export class SenderComponent {
  store = inject(CounterStore);

  increase() {
    this.store.increment();
  }
}
