import { Component, OnInit } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { WongBakerFacesComponent } from './wong-baker-faces/wong-baker-faces.component';
import { WongBakerFaces3Component } from './wong-baker-faces-3/wong-baker-faces.component-3';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  template: `
    <h1>Hello from {{ name }}!</h1>
    <a target="_blank" href="https://angular.dev/overview">
      Learn more about Angular
    </a>
    <app-wong-baker-faces (painScoreSelected)="handlePainSelection($event)"></app-wong-baker-faces>
    <div>&nbsp;</div>

    <form [formGroup]="painForm">
      <app-wong-baker-faces-3 formControlName="painLevel"></app-wong-baker-faces-3>
      <p>Current Form Value: {{ painForm.value | json }}</p>
      <button type="button" (click)="toggleDisabled()">Toggle Disabled</button>
    </form>

  `,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, WongBakerFacesComponent, WongBakerFaces3Component],
})
export class App  {
  painForm: FormGroup;
  
  name = 'Angular';

  userPainLevel: number | null = null;

  constructor(private fb: FormBuilder) {
    this.painForm = this.fb.group({
      // The default value is 0 (No Hurt)
      painLevel: [0, [Validators.required, Validators.min(0)]] 
    });
  }

  toggleDisabled(): void {
    const control = this.painForm.get('painLevel');
    if (control?.disabled) {
      control.enable();
    } else {
      control?.disable();
    }
  }

  handlePainSelection(score: number): void {
    this.userPainLevel = score;
    // You can now use this score to update a patient record or perform other logic
    console.log(`The final selected pain score is: ${this.userPainLevel}`);
  }
}

bootstrapApplication(App);
