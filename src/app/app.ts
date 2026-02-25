import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './footer/footer';
import { Header } from './header/header';
import { Counter } from './counter/counter';

@Component({
  selector: 'app-root',
  imports: [Footer, Header, Counter],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
