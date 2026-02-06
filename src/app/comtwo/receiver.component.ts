import { Component, computed, inject } from '@angular/core';
import { CounterStore } from '../counter-store';
@Component({
  selector: 'app-receiver',
  template: `<h2>{{count()}}</h2>`,
})
export class ReceiverComponent {
  store = inject(CounterStore);
  count = this.store.countX;

  // This remains reactive and updates whenever countX changes
  // displayCount = computed(() => `Current total: ${this.store.countX()}`);
}
