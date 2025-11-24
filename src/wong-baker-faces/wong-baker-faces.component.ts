import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FaceRating {
  value: number;
  description: string;
  // A simple emoji representation can be used for demonstration or a quick visual substitute
  // In a real application, you'd use SVGs or image assets for the official faces.
  emoji: string;
}

@Component({
  selector: 'app-wong-baker-faces',
  templateUrl: './wong-baker-faces.component.html',
  styleUrls: ['./wong-baker-faces.component.css'],
  imports: [CommonModule],
})
export class WongBakerFacesComponent {
  /**
   * Defines the 6-point Wong-Baker Faces Pain Rating Scale.
   * The numerical scores are 0, 2, 4, 6, 8, 10.
   */
  readonly faces: FaceRating[] = [
    { value: 0, description: 'No Hurt', emoji: '😀' },
    { value: 2, description: 'Hurts Little Bit', emoji: '🙂' },
    { value: 4, description: 'Hurts Little More', emoji: '😐' },
    { value: 6, description: 'Hurts Even More', emoji: '😟' },
    { value: 8, description: 'Hurts Whole Lot', emoji: '😨' },
    { value: 10, description: 'Hurts Worst', emoji: '😭' },
  ];

  /**
   * Holds the currently selected pain score.
   */
  selectedPainScore: number | null = null;

  /**
   * An output event emitter to notify the parent component of the selected score.
   */
  @Output() painScoreSelected = new EventEmitter<number>();

  /**
   * Handles the selection of a face/pain score.
   * @param score The numerical pain score selected (0, 2, 4, 6, 8, or 10).
   */
  selectScore(score: number): void {
    this.selectedPainScore = score;
    this.painScoreSelected.emit(score);
    console.log(`Pain Score Selected: ${score}`);
  }
}
