import { CommonModule } from '@angular/common';
import { Component, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

interface FaceRating {
  value: number;
  description: string;
  svgPath: string; // Using the SVG paths from the previous example
}

@Component({
  selector: 'app-wong-baker-faces-3',
  templateUrl: './wong-baker-faces.component-3.html',
  styleUrls: ['./wong-baker-faces.component-3.css'],
  imports: [CommonModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => WongBakerFaces3Component),
      multi: true
    }
  ]
})
export class WongBakerFaces3Component implements ControlValueAccessor {

  readonly faces: FaceRating[] = [
    // Ensure these paths match your asset structure
    { value: 0, description: 'No Hurt', svgPath: 'assets/wong-baker/pain-0.svg' },
    { value: 2, description: 'Hurts Little Bit', svgPath: 'assets/wong-baker/pain-2.svg' },
    { value: 4, description: 'Hurts Little More', svgPath: 'assets/wong-baker/pain-4.svg' },
    { value: 6, description: 'Hurts Even More', svgPath: 'assets/wong-baker/pain-6.svg' },
    { value: 8, description: 'Hurts Whole Lot', svgPath: 'assets/wong-baker/pain-8.svg' },
    { value: 10, description: 'Hurts Worst', svgPath: 'assets/wong-baker/pain-10.svg' },
  ];

  /** The internal value of the component (the selected pain score) */
  selectedPainScore: number | null = null;

  /** Callbacks required by ControlValueAccessor */
  private onChange: (value: any) => void = () => {};
  private onTouched: () => void = () => {};

  isDisabled: boolean = false;

  // --- CVA Implementation ---

  /**
   * Called by Angular Forms to write a value into the component.
   * @param value The pain score (number) provided by the FormControl.
   */
  writeValue(value: number): void {
    if (value !== undefined) {
      this.selectedPainScore = value;
    }
  }

  /**
   * Called by Angular Forms to register a function that reports changes back to the form.
   * @param fn The function to call when the component's value changes.
   */
  registerOnChange(fn: (value: any) => void): void {
    this.onChange = fn;
  }

  /**
   * Called by Angular Forms to register a function that reports when the component is "touched."
   * @param fn The function to call when the component is interacted with.
   */
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  /**
   * Called by Angular Forms to set the component's disabled state.
   * @param isDisabled Whether the form control is disabled.
   */
  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }

  // --- Component Logic ---

  /**
   * Handles the selection of a face/pain score.
   * @param score The numerical pain score selected.
   */
  selectScore(score: number): void {
    if (this.isDisabled) {
      return;
    }

    // 1. Update the internal state
    this.selectedPainScore = score;
    
    // 2. Notify the form control about the change
    this.onChange(score);

    // 3. Mark the control as touched
    this.onTouched();
  }

  // Additionally, ensure the touch event is triggered on focus/blur if needed,
  // but for a simple click interface, `onTouched()` in `selectScore` is sufficient.
}