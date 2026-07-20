import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { Aviso } from '../../models/aviso.model';
import { AvisoService } from '../../services/aviso.service';
import { AvisoListComponent } from '../../components/aviso-list/aviso-list.component';
import { ConfirmarEliminarModalComponent } from '../../components/confirmar-eliminar-modal/confirmar-eliminar-modal.component';

/**
 * Página principal de la aplicación. Muestra el listado de avisos
 * creados por el usuario (Figura 1 del enunciado del examen) y
 * permite navegar hacia la página de creación de un nuevo aviso.
 *
 * Responsabilidades de esta página:
 *  1. Cargar los avisos desde el servicio (que a su vez los recupera
 *     de Capacitor Preferences) cada vez que la página se muestra.
 *  2. Recibir el evento "eliminar" emitido por AvisoListComponent.
 *  3. Abrir la ventana modal de confirmación (ConfirmarEliminarModalComponent).
 *  4. Si el usuario confirma, llamar al servicio para eliminar el aviso
 *     y refrescar el listado.
 */
@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule, AvisoListComponent],
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss']
})
export class InicioPage implements OnInit {

  /** Listado de avisos que se muestra en pantalla. */
  avisos: Aviso[] = [];

  constructor(
    private avisoService: AvisoService,
    private modalCtrl: ModalController
  ) { }

  ngOnInit(): void {
    this.cargarAvisos();
  }

  /**
   * ionViewWillEnter es parte del ciclo de vida propio de Ionic
   * (no de Angular). Se ejecuta cada vez que la página está a punto
   * de mostrarse en pantalla, por ejemplo al volver desde la página
   * de creación de avisos. Esto asegura que el listado siempre esté
   * actualizado sin necesidad de recargar toda la aplicación.
   */
  ionViewWillEnter(): void {
    this.cargarAvisos();
  }

  /** Solicita al servicio el listado actualizado de avisos. */
  private async cargarAvisos(): Promise<void> {
    this.avisos = await this.avisoService.obtenerAvisos();
  }

  /**
   * Maneja el evento de eliminación emitido desde AvisoListComponent.
   * Primero busca el aviso para mostrar su título en el modal, luego
   * abre la ventana modal de confirmación y espera su resultado.
   */
  async onEliminarAviso(id: string): Promise<void> {
    const aviso = this.avisos.find(a => a.id === id);
    if (!aviso) {
      return;
    }

    const modal = await this.modalCtrl.create({
      component: ConfirmarEliminarModalComponent,
      componentProps: { tituloAviso: aviso.titulo }
    });

    await modal.present();

    const { data } = await modal.onWillDismiss();

    if (data?.confirmado) {
      await this.avisoService.eliminarAviso(id);
      await this.cargarAvisos();
    }
  }
}
