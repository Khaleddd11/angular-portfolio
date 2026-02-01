import { Component, input } from '@angular/core';
import { Project } from '../models/portfolio-data';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  readonly projects = input.required<Project[]>();
}
