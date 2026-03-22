import { Component, inject } from '@angular/core';
import { Country } from '../../models/country.interface';
import { GameService } from '../../services/game.service';
import { ScoreService } from '../../services/score.service';
import { ButtonComponent } from '../ui/button/button.component';
import {MatCardModule} from '@angular/material/card';
import { FlagComponent } from '../ui/flag/flag.component';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-game',
  imports: [ButtonComponent, MatCardModule, FlagComponent],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css'
})
export class GameComponent {
  gameService = inject(GameService);
  scoreService = inject(ScoreService);
  toastr = inject(ToastrService);

  constructor() {
    this.gameService.startGame();
  }

  guess(country: Country) {
    const isCorrect = this.gameService.game(country);
    if (isCorrect) {
      this.toastr.success(`Combo x${this.scoreService.combo()}`, 'Correct!');
    } else {
      this.toastr.error('Combo reset!', 'Wrong!');
    }
  }




}
