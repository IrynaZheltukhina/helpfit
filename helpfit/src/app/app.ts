import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UkraineBanner } from './components/ukraine-banner/ukraine-banner';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UkraineBanner, Header, Footer],
  template: `
    <app-ukraine-banner />
    <app-header />
    <main><router-outlet /></main>
    <app-footer />
  `,
  styles: [`main { min-height: calc(100vh - 30px - 64px - 320px); }`]
})
export class App {}
