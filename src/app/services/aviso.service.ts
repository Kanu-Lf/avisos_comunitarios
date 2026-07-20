import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Aviso } from '../models/aviso.model';

/**
 * Servicio encargado de toda la lógica de negocio relacionada con los avisos:
 * obtener el listado, agregar un nuevo aviso y eliminar uno existente.
 *
 * Siguiendo la recomendación del profesor en la ayudantía (ver
 * "Ayudantia YOUTUBE 2.txt"), se utiliza el plugin oficial de Capacitor
 * "Preferences" para la persistencia, en lugar de SQLite. Preferences
 * funciona como un almacenamiento clave-valor, similar a localStorage,
 * pero de manera segura y soportada de forma oficial por Capacitor.
 *
 * Como Preferences solo almacena strings, el arreglo de avisos se guarda
 * serializado como JSON bajo una única clave ("avisos").
 */
@Injectable({
  providedIn: 'root'
})
export class AvisoService {

  /** Clave utilizada para guardar el listado de avisos en Preferences. */
  private readonly STORAGE_KEY = 'avisos';

  constructor() { }

  /**
   * Obtiene el listado completo de avisos guardados en Preferences.
   * Si no existe información almacenada todavía, retorna un arreglo vacío.
   */
  async obtenerAvisos(): Promise<Aviso[]> {
    const { value } = await Preferences.get({ key: this.STORAGE_KEY });
    if (!value) {
      return [];
    }
    return JSON.parse(value) as Aviso[];
  }

  /**
   * Agrega un nuevo aviso al listado persistido.
   * Internamente recupera el listado actual, agrega el nuevo elemento
   * al inicio (para que los avisos más recientes aparezcan primero)
   * y vuelve a guardar todo el arreglo en Preferences.
   */
  async agregarAviso(nuevoAviso: Aviso): Promise<void> {
    const avisos = await this.obtenerAvisos();
    avisos.unshift(nuevoAviso);
    await Preferences.set({
      key: this.STORAGE_KEY,
      value: JSON.stringify(avisos)
    });
  }

  /**
   * Elimina un aviso del listado a partir de su id.
   * Filtra el arreglo excluyendo el aviso indicado y persiste el resultado.
   */
  async eliminarAviso(id: string): Promise<void> {
    const avisos = await this.obtenerAvisos();
    const avisosFiltrados = avisos.filter(aviso => aviso.id !== id);
    await Preferences.set({
      key: this.STORAGE_KEY,
      value: JSON.stringify(avisosFiltrados)
    });
  }
}
