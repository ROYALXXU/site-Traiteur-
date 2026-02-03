import { Component } from '@angular/core';
import {NgForOf} from '@angular/common';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-realisations',
  templateUrl: './realisations.component.html',
  imports: [
    NgForOf,
  ],
  styleUrls: ['./realisations.component.css']
})
export class RealisationsComponent {
  realisations = [
    {
      title: 'Mariage Élégant',
      description: 'Buffet gastronomique pour une réception raffinée.',
      image: 'assets/images/realisation1.jpg'
    },
    {
      title: 'Cocktail Professionnel',
      description: 'Service traiteur pour événements d’entreprise.',
      image: 'assets/images/realisation2.jpg'
    },
    {
      title: 'Dîner Privé',
      description: 'Expérience culinaire sur mesure.',
      image: 'assets/images/realisation3.jpg'
    }
  ];
}
