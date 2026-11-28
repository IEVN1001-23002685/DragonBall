import { Component, OnInit } from '@angular/core';
import { IHeroes } from '../heroes';
import { HeroesService } from '../heroes.service';

@Component({
  selector: 'app-heroes-ist',
  standalone: false,
  templateUrl: './heroes-ist.html',
})
export class HeroesIst implements OnInit {
  imageWidth = 120;
  imageMargin = 4;
  muestraImage = true;
  listFilter = '';
  raceFilter = '';
  genderFilter = '';
  heroes: IHeroes[] = [];

  constructor(private heroesService: HeroesService) {}

  ngOnInit(): void {
    this.heroesService.getHeroes().subscribe({
      next: (heroes) => (this.heroes = heroes),
      error: (err) => console.error('Error cargando héroes', err),
    });
  }

  get races(): string[] {
    return [...new Set(this.heroes.map((hero) => hero.race).filter(Boolean))].sort();
  }

  get genders(): string[] {
    return [...new Set(this.heroes.map((hero) => hero.gender).filter(Boolean))].sort();
  }

  get filteredHeroes(): IHeroes[] {
    const name = this.listFilter.toLowerCase().trim();

    return this.heroes.filter((hero) => {
      const matchesName = hero.name.toLowerCase().includes(name);
      const matchesRace = !this.raceFilter || hero.race === this.raceFilter;
      const matchesGender = !this.genderFilter || hero.gender === this.genderFilter;
      return matchesName && matchesRace && matchesGender;
    });
  }

  clearFilters(): void {
    this.listFilter = '';
    this.raceFilter = '';
    this.genderFilter = '';
  }

  showImage(): void {
    this.muestraImage = !this.muestraImage;
  }
}
