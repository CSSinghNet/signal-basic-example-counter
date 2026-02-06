import { Component, inject, output, signal } from '@angular/core';
import { CounterStore } from '../counter-store';
import { ChildComponent } from '../comtwo/child.component';
@Component({
  selector: 'app-parent',
  template: `

<h2>Parent Count:{{count()}}</h2>

  <app-child [count]="count()" (countChnage)="count.set($event)"/>
  `,

  imports: [ChildComponent],
})
export class ParentComponent {
  count = signal<number>(10);
}
