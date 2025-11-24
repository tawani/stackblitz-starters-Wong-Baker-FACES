import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { WongBakerFacesComponent } from './wong-baker-faces/wong-baker-faces.component';

@Component({
  selector: 'app-root',
  template: `
    <h1>Hello from {{ name }}!</h1>
    <a target="_blank" href="https://angular.dev/overview">
      Learn more about Angular
    </a>
    <app-wong-baker-faces (painScoreSelected)="handlePainSelection($event)"></app-wong-baker-faces>
  `,
  imports: [WongBakerFacesComponent],
})
export class App {
  name = 'Angular';

  userPainLevel: number | null = null;

  handlePainSelection(score: number): void {
    this.userPainLevel = score;
    // You can now use this score to update a patient record or perform other logic
    console.log(`The final selected pain score is: ${this.userPainLevel}`);
  }
}

bootstrapApplication(App);
