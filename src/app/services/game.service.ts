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
  lastAnswerCorrect = signal<Country | null>(null);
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

    const selectedCountry: Country = country === a ? b : a;

    const winningCountry = country.population >= selectedCountry.population ? country : selectedCountry;


  const other = country === a ? b : a;
  const winner = country.population >= other.population ? country : other;

    if(winningCountry) {
      this.scoreService.correct();
      this.lastAnswerCorrect.set(winningCountry);
    } else {
      this.scoreService.wrong();
    }
    this.pickCountries();
  }

    endGame() {
      this.scoreService.reset();
    }

}
