import { Component, computed, inject, input, output } from '@angular/core';
import { CounterStore } from '../counter-store';
@Component({
  selector: 'app-child',
  template: `<h2>Child Count {{count()}}</h2>
  
  <button (click)="increment()">increment</button>
  `,
})
export class ChildComponent {
  count = input<number>(0);
  countChnage = output<number>();

  increment() {
    this.countChnage.emit(this.count() + 1);
  }
}
