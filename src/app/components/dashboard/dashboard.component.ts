import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { GameComponent } from '../game/game.component';
import { ScoreService } from '../../services/score.service';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ButtonComponent } from '../ui/button/button.component';

@Component({
  selector: 'app-dashboard',
  imports: [GameComponent, MatSlideToggleModule, ButtonComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  router = inject(Router);
  scoreService = inject(ScoreService);
  newgame = false;


  createNewGame() {
    this.router.navigate(['game']);
  }
}
