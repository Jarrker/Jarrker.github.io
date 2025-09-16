import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive], // Importa directivas para navegación y rutas
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  //menuOpen = false; // Controla si el menú hamburguesa está abierto o cerrado

  // Alterna el estado del menú hamburguesa (mostrar/ocultar)
  //toggleMenu() {
    //this.menuOpen = !this.menuOpen;
  //}

  menuOpen = false;

  constructor(private router: Router) {
    // Cierra el menú cuando se completa una navegación
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe(() => this.menuOpen = false);
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }
}
