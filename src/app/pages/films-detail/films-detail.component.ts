// src/app/pages/films-detail/films-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GhibliService } from '../../services/ghibli.service';
import { FilmDTO } from '../../models/film.dto';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-film-detail',
  standalone: true,
  templateUrl: './films-detail.component.html',
  styleUrls: ['./films-detail.component.scss'],
  imports: [CommonModule, MatButtonModule, MatExpansionModule],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('400ms ease-out', style({ opacity: 1 }))
      ])
    ])
  ]
})
export class FilmDetailComponent implements OnInit {
  film?: FilmDTO;
  showDetails = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ghibliService: GhibliService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.ghibliService.getFilmById(id).subscribe({
      next: (data) => {
        this.film = {
          ...data,
          image: `https://picsum.photos/seed/${data.id}/400/300`
        };
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/']);  // Cambiado de '/films' a '/'
  }
}