import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Aviso } from '../../models/aviso.model';
import { AvisoItemComponent } from '../aviso-item/aviso-item.component';

/**
 * Componente que recibe el arreglo completo de avisos y los recorre
 * usando la directiva estructural *ngFor, delegando la presentación
 * individual de cada aviso al componente AvisoItemComponent.
 *
 * - @Input(): recibe el arreglo de avisos desde la página padre (InicioPage).
 *   Este componente NO sabe de dónde vienen los avisos (Preferences,
 *   un web service, etc.), solo sabe que debe mostrarlos. Esto es lo que
 *   hace que el componente sea reutilizable, tal como explicó el profesor.
 * - @Output(): re-emite el evento "eliminar" que recibe de cada
 *   AvisoItemComponent hijo, para que sea InecioPage quien finalmente
 *   decida qué hacer (abrir el modal de confirmación).
 */
@Component({
  selector: 'app-aviso-list',
  standalone: true,
  imports: [CommonModule, IonicModule, AvisoItemComponent],
  templateUrl: './aviso-list.component.html',
  styleUrls: ['./aviso-list.component.scss']
})
export class AvisoListComponent {

  /** Arreglo de avisos a mostrar. Provisto desde el componente padre. */
  @Input() avisos: Aviso[] = [];

  /** Evento que se propaga hacia el padre cuando se solicita eliminar un aviso. */
  @Output() eliminar = new EventEmitter<string>();

  /** Reenvía el id recibido desde AvisoItemComponent hacia el padre (InicioPage). */
  onEliminar(id: string): void {
    this.eliminar.emit(id);
  }
}
