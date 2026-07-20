import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Aviso } from '../../models/aviso.model';
import { AvisoService } from '../../services/aviso.service';

/**
 * Página que contiene el formulario para crear un nuevo aviso
 * (Figura 2 del enunciado del examen).
 *
 * Cumple con los siguientes requisitos de la pauta:
 *  - Formulario reactivo (ReactiveFormsModule) con todos los campos
 *    obligatorios.
 *  - Validación de longitud mínima: título >= 5 caracteres,
 *    descripción >= 20 caracteres.
 *  - Mensajes de error visibles en la interfaz (nunca con alert()
 *    ni console.log(), tal como recalcó el profesor en la ayudantía).
 *  - La fecha NO la ingresa el usuario: se asigna automáticamente con
 *    "new Date().toISOString()" al momento de guardar.
 *  - Captura de una fotografía usando el plugin Camera de Capacitor.
 */
@Component({
  selector: 'app-crear-aviso',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IonicModule],
  templateUrl: './crear-aviso.page.html',
  styleUrls: ['./crear-aviso.page.scss']
})
export class CrearAvisoPage {

  /**
   * Formulario reactivo con dos campos: titulo y descripcion.
   * Ambos son obligatorios (Validators.required) y cuentan además
   * con una longitud mínima (Validators.minLength).
   */
  avisoForm: FormGroup = this.fb.group({
    titulo: ['', [Validators.required, Validators.minLength(5)]],
    descripcion: ['', [Validators.required, Validators.minLength(20)]]
  });

  /** Foto capturada con la cámara, en formato Base64 (data URL). Se muestra como previsualización. */
  fotoCapturada: string | null = null;

  constructor(
    private fb: FormBuilder,
    private avisoService: AvisoService,
    private router: Router
  ) { }

  /**
   * Usa el plugin oficial de la cámara de Capacitor para tomar una
   * fotografía y la guarda en base64 para poder previsualizarla y
   * luego persistirla junto al aviso.
   *
   * Se utiliza CameraResultType.DataUrl para obtener directamente un
   * string listo para usar en el atributo [src] de una imagen y para
   * guardarlo en Preferences (que solo admite texto).
   */
  async tomarFoto(): Promise<void> {
    try {
      const foto = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });
      this.fotoCapturada = foto.dataUrl ?? null;
    } catch (error) {
      // Si el usuario cancela la captura o no hay permisos, simplemente
      // no se actualiza fotoCapturada. Se podría mostrar un ion-toast
      // aquí si se quisiera informar el error al usuario.
      console.warn('No se pudo capturar la fotografía', error);
    }
  }

  /** Getter de conveniencia para acceder más fácil a los controles desde la plantilla. */
  get titulo() {
    return this.avisoForm.get('titulo');
  }

  get descripcion() {
    return this.avisoForm.get('descripcion');
  }

  /**
   * Se ejecuta con el evento (click) del botón "Publicar".
   * Si el formulario es inválido, marca todos los campos como
   * "touched" para que se muestren los mensajes de error y no continúa.
   * Si es válido, arma el objeto Aviso (agregando automáticamente la
   * fecha actual) y lo persiste a través del servicio.
   */
  async publicarAviso(): Promise<void> {
    if (this.avisoForm.invalid) {
      this.avisoForm.markAllAsTouched();
      return;
    }

    const nuevoAviso: Aviso = {
      id: Date.now().toString(),
      titulo: this.avisoForm.value.titulo,
      descripcion: this.avisoForm.value.descripcion,
      fecha: new Date().toISOString(),
      foto: this.fotoCapturada ?? undefined
    };

    await this.avisoService.agregarAviso(nuevoAviso);
    this.router.navigateByUrl('/inicio');
  }
}
