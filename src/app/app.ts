import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Hero } from './hero/hero';
import { About } from './about/about';
import { Education } from './education/education';
import { Projects } from './projects/projects';
import { Contact } from './contact/contact';
import { Footer } from './footer/footer';
import {
  heroData,
  aboutText,
  educationItems,
  projects,
  contactTagline,
  contactDescription,
  contactEmail,
  socialLinks,
  footerCopyright,
  footerTagline,
} from './data/portfolio-data';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    RouterOutlet,
    Hero,
    About,
    Education,
    Projects,
    Contact,
    Footer,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly heroData = heroData;
  protected readonly aboutText = aboutText;
  protected readonly educationItems = educationItems;
  protected readonly projects = projects;
  protected readonly contactTagline = contactTagline;
  protected readonly contactDescription = contactDescription;
  protected readonly contactEmail = contactEmail;
  protected readonly socialLinks = socialLinks;
  protected readonly footerCopyright = footerCopyright;
  protected readonly footerTagline = footerTagline;
}
