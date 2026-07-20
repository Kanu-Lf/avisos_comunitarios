import { Routes } from '@angular/router';

/**
 * Definición de rutas de la aplicación usando el enrutador de Angular.
 * Como el proyecto usa componentes standalone, cada ruta carga su
 * página de forma perezosa (lazy loading) con loadComponent, lo que
 * mejora el rendimiento inicial de la aplicación.
 */
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full'
  },
  {
    path: 'inicio',
    loadComponent: () =>
      import('./pages/inicio/inicio.page').then(m => m.InicioPage)
  },
  {
    path: 'crear-aviso',
    loadComponent: () =>
      import('./pages/crear-aviso/crear-aviso.page').then(m => m.CrearAvisoPage)
  }
];
