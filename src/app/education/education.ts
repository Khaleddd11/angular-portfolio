import { Component, input } from '@angular/core';
import { EducationItem } from '../models/portfolio-data';

@Component({
  selector: 'app-education',
  imports: [],
  templateUrl: './education.html',
  styleUrl: './education.css',
})
export class Education {
  readonly items = input.required<EducationItem[]>();
}
