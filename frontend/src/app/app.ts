import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/header/header'
import { LandingPage } from './views/landing-page/landing-page';

@Component({
  selector: 'app-root',
  //imports: [RouterOutlet],
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    Header,
    LandingPage
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('frontend');
}
