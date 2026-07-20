import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Aviso } from '../../models/aviso.model';

/**
 * Componente que representa la tarjeta visual de UN solo aviso.
 *
 * Se separó de AvisoListComponent a propósito para cumplir con el
 * requisito de dividir el problema en varios componentes reutilizables
 * (ver pauta: "Crea 3 ó más Componentes para dividir la complejidad
 * del proyecto"). AvisoListComponent se encarga de iterar (*ngFor) y
 * este componente (AvisoItemComponent) se encarga únicamente de
 * mostrar los datos de un aviso y de emitir el evento de borrado.
 *
 * - @Input(): recibe el aviso a mostrar (dato que viene desde el padre).
 * - @Output(): emite el id del aviso cuando el usuario presiona eliminar,
 *   delegando en el componente padre la responsabilidad real de borrar
 *   (mostrar el modal de confirmación y llamar al servicio).
 */
@Component({
  selector: 'app-aviso-item',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './aviso-item.component.html',
  styleUrls: ['./aviso-item.component.scss']
})
export class AvisoItemComponent {

  /** Aviso individual que este componente debe renderizar. */
  @Input() aviso!: Aviso;

  /**
   * Evento que se emite al presionar el botón/ícono de eliminar.
   * Se envía el id del aviso para que el componente padre (InicioPage)
   * sepa cuál debe eliminar.
   */
  @Output() eliminar = new EventEmitter<string>();

  /** Se ejecuta con el evento (click) del botón de eliminar en la plantilla. */
  onEliminarClick(): void {
    this.eliminar.emit(this.aviso.id);
  }
}
