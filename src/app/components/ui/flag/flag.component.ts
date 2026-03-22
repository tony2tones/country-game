import { Component, input } from '@angular/core';
import { Country } from '../../../models/country.interface';

@Component({
  selector: 'app-flag',
  imports: [],
  templateUrl: './flag.component.html',
  styleUrl: './flag.component.css'
})
export class FlagComponent {
  country = input<Country | null>(null);

}
