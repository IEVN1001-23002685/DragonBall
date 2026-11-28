import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { HeroesApiResponse, IHeroes } from './heroes';

@Injectable({
  providedIn: 'root',
})
export class HeroesService {
  private readonly apiUrl = 'https://dragonball-api.com/api/characters';

  constructor(private http: HttpClient) {}

  getHeroes(limit = 58): Observable<IHeroes[]> {
    return this.http
      .get<HeroesApiResponse>(`${this.apiUrl}?limit=${limit}`)
      .pipe(map((response) => response.items));
  }

  getHero(id: number): Observable<IHeroes> {
    return this.http.get<IHeroes>(`${this.apiUrl}/${id}`);
  }
}
