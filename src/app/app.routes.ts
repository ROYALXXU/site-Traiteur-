import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { RealisationsComponent } from './pages/realisations/realisations.component';
import { ContactComponent } from './pages/contact/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'realisations', component: RealisationsComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' }
];
