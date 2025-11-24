import { Component, EventEmitter, Output } from '@angular/core';

interface FaceRating {
  value: number;
  description: string;
  // **NEW:** Use a path to the SVG asset
  svgPath: string;
}

@Component({
  selector: 'app-wong-baker-faces-2',
  templateUrl: './wong-baker-faces.component-2.html',
  styleUrls: ['./wong-baker-faces.component-2.css']
})
export class WongBakerFaces2Component {
  readonly faces: FaceRating[] = [
    { value: 0, description: 'No Hurt', svgPath: 'assets/wong-baker/pain-0.svg' },
    { value: 2, description: 'Hurts Little Bit', svgPath: 'assets/wong-baker/pain-2.svg' },
    { value: 4, description: 'Hurts Little More', svgPath: 'assets/wong-baker/pain-4.svg' },
    { value: 6, description: 'Hurts Even More', svgPath: 'assets/wong-baker/pain-6.svg' },
    { value: 8, description: 'Hurts Whole Lot', svgPath: 'assets/wong-baker/pain-8.svg' },
    { value: 10, description: 'Hurts Worst', svgPath: 'assets/wong-baker/pain-10.svg' },
  ];

  selectedPainScore: number | null = null;
  
  @Output() painScoreSelected = new EventEmitter<number>();

  selectScore(score: number): void {
    this.selectedPainScore = score;
    this.painScoreSelected.emit(score);
  }
}