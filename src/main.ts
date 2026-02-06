import {Component} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import { home } from './app/home';

@Component({
  selector: 'app-root',
  template: ` Hello world! `,
})
export class Playground {
}

bootstrapApplication(home);
