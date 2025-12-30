import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <header class="app-header">
      <h1>People Manager</h1>
    </header>
    <main>
      <router-outlet></router-outlet>
    </main>
    <footer class="app-footer">
      <p>Developed by <strong>Apurv Kumar</strong> | RightDoctors Assignment</p>
    </footer>
  `,
  styles: [`
    .app-header {
      background: #007bff;
      color: white;
      padding: 1rem 2rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .app-header h1 {
      margin: 0;
      font-size: 1.5rem;
      color: white;
    }
    main {
      padding: 1rem;
      min-height: calc(100vh - 140px);
    }
    .app-footer {
      text-align: center;
      padding: 1rem;
      background: #f8f9fa;
      color: #6c757d;
      border-top: 1px solid #dee2e6;
      font-size: 0.9rem;
    }
  `]
})
export class App { }
