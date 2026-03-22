import { inject, Injectable, signal } from '@angular/core';
import { Country } from '../models/country.interface';
import { CountryService } from './country.service';
import { ScoreService } from './score.service';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private countryService = inject(CountryService);
  private scoreService = inject(ScoreService);
  private countries: Country[] = [];

  countryA = signal<Country | null>(null);
  countryB = signal<Country | null>(null);
  gameActive = signal(false);
  
  constructor() { 
    this.countryService.getCountries().subscribe(data => {
      this.countries = data;
    });
  }
  
  startGame() {
    this.scoreService.reset();
    this.gameActive.set(true);
    this.pickCountries()
  }

  pickCountries() {
    const shuffle = [...this.countries].sort(() => Math.random() - 0.5);
    this.countryA.set(shuffle[0]);
    this.countryB.set(shuffle[1]);
  }

  game(country:Country) {
    const a = this.countryA();
    const b = this.countryB();

    if(!a || !b) return;

    const correctAnswer = country.population >= (country === a ? b.population : a.population);

    if(correctAnswer) {
      this.scoreService.correct();
    } else {
      this.scoreService.wrong();
    }
    this.pickCountries();
  }

    endGame() {
      this.scoreService.reset();
    }

}
