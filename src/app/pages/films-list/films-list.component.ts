// src/app/pages/films-list/films-list.component.ts
import { Component, OnInit } from '@angular/core';
import { GhibliService } from '../../services/ghibli.service';
import { FilmDTO } from '../../models/film.dto';
import { Router } from '@angular/router';
import { trigger, transition, style, animate } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';


@Component({
  selector: 'app-films-list',
  standalone: true,
  templateUrl:'./films-list.component.html',
  styleUrls: ['./films-list.component.scss'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('500ms ease-out', style({ opacity: 1 }))
      ])
    ])
  ],
  imports: [CommonModule, MatCardModule, MatProgressSpinnerModule, MatTableModule, MatIconModule, MatButtonModule]
})
export class FilmsListComponent implements OnInit {
  films: FilmDTO[] = [];
  loading = true;
  viewMode: 'cards' | 'table' = 'cards';

  constructor(private ghibliService: GhibliService, private router: Router) {}

  ngOnInit(): void {
    this.ghibliService.getFilms().subscribe({
      next: (data) => {
        this.films = data.map(film => ({
          ...film,
          image: `https://picsum.photos/seed/${film.id}/300/200` // imagen simulada
        }));
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  goToDetail(id: string): void {
    this.router.navigate(['/film', id]);
  }
}
