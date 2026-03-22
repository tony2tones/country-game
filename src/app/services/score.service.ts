import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ScoreService {

  score = signal(0);
  combo = signal(0);
  showResults = signal(false);
  totalScore = computed(() => this.score() + this.combo());
  previousScore = signal(0);
  feedbackVisible = signal(false);
  feedbackComboSnapshot = signal(0);

  correct() {
    this.previousScore.set(this.totalScore());
    this.score.update(s => s + 1);
    this.combo.update(c => c + 1);
    this.feedbackComboSnapshot.set(this.combo());
    this.feedbackVisible.set(false);
    setTimeout(() => this.feedbackVisible.set(true), 10);
    setTimeout(() => this.feedbackVisible.set(false), 1800);
  }
  
  wrong() {
    this.combo.set(0);
    this.showResults.set(true);
  }
  
  reset() {
    this.score.set(0);
    this.combo.set(0);
    this.showResults.set(false);
  }

}
