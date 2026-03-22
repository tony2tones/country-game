import { Component, effect, input, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Country } from '../../../models/country.interface';

@Component({
  selector: 'app-flag',
  imports: [DecimalPipe],
  templateUrl: './flag.component.html',
  styleUrl: './flag.component.css'
})
export class FlagComponent {
  country = input<Country | null>(null);
  showDetials = input<boolean | null>(false);
  loaded = signal(false);

  onFlagLoad() {
    this.loaded.set(true);
  }

  onFlagError(event: Event) {
    (event.target as HTMLImageElement).src = 'assets/flag-fallback.png';
    this.loaded.set(true);
  }
}
