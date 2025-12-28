// src/app/services/ghibli.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FilmDTO } from '../models/film.dto';

@Injectable({
  providedIn: 'root'
})
export class GhibliService {
  private apiUrl = 'https://ghibliapi.vercel.app/films';

  constructor(private http: HttpClient) {}

  getFilms(): Observable<FilmDTO[]> {
    return this.http.get<FilmDTO[]>(this.apiUrl);
  }

  getFilmById(id: string): Observable<FilmDTO> {
    return this.http.get<FilmDTO>(`${this.apiUrl}/${id}`);
  }
}