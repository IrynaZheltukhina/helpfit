import { Component } from '@angular/core';

@Component({
  selector: 'app-ukraine-banner',
  imports: [],
  template: `
    <div class="ukraine-banner">
      <div class="row blue">Glory to Ukraine</div>
      <div class="row yellow">Glory to the Heroes</div>
    </div>`,
  styles: [`
    :host { display: block; }
    .ukraine-banner { display: flex; flex-direction: column; width: 100%; }
    .row {
      height: 20px;
      display: flex; align-items: center; justify-content: flex-end;
      padding-right: 16px;
      font-size: 11px; font-weight: 700; letter-spacing: .6px;
    }
    .blue   { background: #005BBB; color: #fff; }
    .yellow { background: #FFD700; color: #1a3a6b; }
  `]
})
export class UkraineBanner {}
