// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: '', 
    loadComponent: () => import('./pages/films-list/films-list.component')
      .then(m => m.FilmsListComponent) 
  },
  { 
    path: 'film/:id', 
    loadComponent: () => import('./pages/films-detail/films-detail.component')
      .then(m => m.FilmDetailComponent) 
  },
  { 
    path: '**', 
    redirectTo: '' 
  }
];