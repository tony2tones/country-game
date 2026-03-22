import { Component, inject } from '@angular/core';
import { GameService } from '../../services/game.service';
import { ScoreService } from '../../services/score.service';
import { ButtonComponent } from '../ui/button/button.component';
import {MatCardModule} from '@angular/material/card';
import { FlagComponent } from '../ui/flag/flag.component';

@Component({
  selector: 'app-game',
  imports: [ButtonComponent, MatCardModule, FlagComponent],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css'
})
export class GameComponent {
  gameService = inject(GameService);
  scoreService = inject(ScoreService);

  constructor() {
    this.gameService.startGame();
  }



}
