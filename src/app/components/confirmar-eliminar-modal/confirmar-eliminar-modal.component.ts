import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';

/**
 * Ventana modal (ion-modal) que se usa para confirmar la eliminación
 * de una publicación, tal como lo pide explícitamente la pauta del
 * examen: "Use una ventana modal para confirmar la eliminación de una
 * publicación".
 *
 * Este componente no elimina nada por sí mismo: solo pregunta al
 * usuario y cierra el modal (dismiss) indicando si confirmó o canceló.
 * Quien realmente llama al servicio para borrar es InicioPage, que es
 * quien abrió el modal a través del ModalController.
 */
@Component({
  selector: 'app-confirmar-eliminar-modal',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './confirmar-eliminar-modal.component.html',
  styleUrls: ['./confirmar-eliminar-modal.component.scss']
})
export class ConfirmarEliminarModalComponent {

  /** Título del aviso que se está por eliminar, solo para mostrarlo en el mensaje. */
  @Input() tituloAviso: string = '';

  constructor(private modalCtrl: ModalController) { }

  /** Cierra el modal indicando que el usuario confirmó la eliminación. */
  confirmar(): void {
    this.modalCtrl.dismiss({ confirmado: true }, 'confirm');
  }

  /** Cierra el modal indicando que el usuario canceló la acción. */
  cancelar(): void {
    this.modalCtrl.dismiss({ confirmado: false }, 'cancel');
  }
}
