import { Component, input } from '@angular/core';
import { SocialLink } from '../models/portfolio-data';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  readonly tagline = input.required<string>();
  readonly description = input.required<string>();
  readonly email = input.required<string>();
  readonly socialLinks = input.required<SocialLink[]>();
}
