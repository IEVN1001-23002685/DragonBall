import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { HeroesIst } from './heroes-ist/heroes-ist';
import { HeroesFilterPipe } from './heroes-filter-pipe';

@NgModule({
  declarations: [HeroesIst, HeroesFilterPipe],
  imports: [CommonModule, FormsModule],
  exports: [HeroesIst],
})
export class HeroesModule {}
