import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ImcComponent } from './components/imc/imc.component';
import { NotFoundComponent } from './components/not-found/not-found.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'imc', component: ImcComponent },
  { path: '**', component: NotFoundComponent },
];
