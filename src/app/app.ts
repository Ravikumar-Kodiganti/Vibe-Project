// src/app/app.component.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Loginpage } from "./pages/loginpage/loginpage";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],          // ← must import RouterOutlet here
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {}