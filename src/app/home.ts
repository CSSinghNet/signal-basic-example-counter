import {
  Component,
  computed,
  effect,
  linkedSignal,
  signal,
} from '@angular/core';

import { RouterOutlet } from '@angular/router';
import { ReceiverComponent } from './comtwo/receiver.component';
import { SenderComponent } from './comone/sender.component';
import { ParentComponent } from './comone/parent.componet';

@Component({
  selector: 'app-home',
  template: ` {{name()}}
  
  {{count()}}
  {{doublyCount()}}

  <button (click)="updateCount()">updat count value</button>
  <button (click)="updateCountTwo()">updat count Two value</button>
  <router-outlet/>


  <app-sender/>
  <app-receiver/>


  <app-parent/>

  `,

  imports: [RouterOutlet, SenderComponent, ReceiverComponent, ParentComponent],
})
export class home {
  // create signal
  name = signal('hello hi');

  count = signal<number>(0);
  countTwo = signal<number>(0);

  // calculation
  doublyCount = computed(() => this.count() * 2);

  // doublyCount = linkedSignal({
  //   source: this.count, // Specifically tracks this signal
  //   computation: (newVal, previous) => {
  //     // Access previous source and previous signal result
  //     console.log(
  //       `Old source: ${previous?.source}, Old value: ${previous?.value}`
  //     );
  //     return newVal > (previous?.source ?? 0) ? 'Increasing' : 'Decreasing';
  //   },
  // });

  updateCount() {
    // this.count.set(5);
    this.count.update((v) => v + 1);
  }

  updateCountTwo() {
    this.countTwo.update((v) => v + 1);
  }

  // signal chnages
  _ = effect(() => {
    console.log(this.count());
    // console.log(this.countTwo());
  });
}
