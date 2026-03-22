import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ScoreService {

  score = signal(0);
  combo = signal(0);
  totalScore = computed(() => this.score() + this.combo());
  previousScore = signal(0);

  correct() {
    this.previousScore.set(this.totalScore());
    this.score.update(s => s + 1);
    this.combo.update(c => c + 1);
  }
  
  wrong() {
    this.combo.set(0);
  }
  
  reset() {
    this.score.set(0);
    this.combo.set(0);
  }

}
