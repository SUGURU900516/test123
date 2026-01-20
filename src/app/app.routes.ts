import { Routes } from '@angular/router';
import { PracticeComponent } from './practice/practice.component';
import { SecondComponent } from './second/second.component';

export const routes: Routes = [
  { path: 'practice', component: PracticeComponent,},
  { path: 'second', component: SecondComponent },
  { path: '', redirectTo: 'practice', pathMatch: 'full' }
];
