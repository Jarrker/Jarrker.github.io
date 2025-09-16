import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';  // Necesario para *ngFor y *ngIf

@Component({
  selector: 'app-nosotros',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nosotros.component.html',
  styleUrls: ['./nosotros.component.css']
})
export class NosotrosComponent {
  faqItems = [
    {
      question: '¿Qué servicios ofrece Melamina Studio?',
      answer: 'Melamina Studio ofrece una amplia gama de servicios que incluyen diseño arquitectónico, construcción con drywall y melamina, diseño de interiores, modelado 3D, vinilos decorativos, entre otros. También brindan asesoramiento personalizado en cada fase del proyecto.'
    },
    {
      question: '¿Cuánto tiempo tarda en completarse un proyecto?',
      answer: 'El tiempo varía según el tipo y la escala del proyecto, pero Melamina Studio trabaja para entregar dentro de los plazos acordados con calidad garantizada.'
    },
    {
      question: '¿Qué materiales utilizan en los proyectos de construcción?',
      answer: 'Utilizan materiales modernos de alta calidad con variedad en colores, con énfasis en calidad y durabilidad.'
    },
    {
      question: '¿Ofrecen asesoría antes de iniciar el proyecto?',
      answer: 'Sí, brindan asesoría personalizada para asegurar que cada proyecto cumpla con las expectativas del cliente.'
    },
    {
      question: '¿Realizan proyectos fuera de Trujillo?',
      answer: 'Sí, sujeto a previa evaluación. Contamos con experiencia y capacidad para proyectos en diversas localidades.'
    },
    {
      question: '¿Cuáles son las garantías que ofrece Melamina Studio?',
      answer: 'Ofrecen garantías claras y transparentes para la tranquilidad de sus clientes.'
    }
  ];

  openIndex: number | null = null;

  toggle(index: number) {
    this.openIndex = this.openIndex === index ? null : index;
  }

  isOpen(index: number): boolean {
    return this.openIndex === index;
  }
}
