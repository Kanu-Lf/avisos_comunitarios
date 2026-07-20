import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterOutlet } from '@angular/router';

/**
 * Componente raíz de la aplicación. Solo contiene el <ion-router-outlet>,
 * que es donde Angular renderiza la página correspondiente según la
 * ruta activa (definida en app.routes.ts).
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IonicModule, RouterOutlet],
  template: `<ion-app><ion-router-outlet></ion-router-outlet></ion-app>`
})
export class AppComponent {}
