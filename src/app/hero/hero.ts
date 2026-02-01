import { Component, input } from '@angular/core';
import { HeroData } from '../models/portfolio-data';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  readonly data = input.required<HeroData>();
}
