/**
 * Interfaz que representa un aviso o publicación de la comunidad.
 * Cada aviso contiene la información mínima solicitada por el examen:
 * un identificador único, un título, una descripción, la fecha de creación
 * (asignada automáticamente por el sistema, nunca por el usuario) y,
 * opcionalmente, una fotografía capturada con el plugin de la cámara.
 */
export interface Aviso {
  /** Identificador único del aviso. Se genera con Date.now() para simplificar. */
  id: string;

  /** Título breve del aviso (mínimo 5 caracteres, validado en el formulario). */
  titulo: string;

  /** Descripción detallada del aviso (mínimo 20 caracteres, validado en el formulario). */
  descripcion: string;

  /**
   * Fecha de creación del aviso en formato ISO (string).
   * Se guarda como string porque así se serializa correctamente en
   * Capacitor Preferences (que solo admite texto plano / JSON).
   */
  fecha: string;

  /**
   * Foto asociada al aviso, en formato Base64 (data URL).
   * Es opcional porque, en teoría, se podría guardar un aviso sin foto,
   * aunque la interfaz siempre pedirá una fotografía.
   */
  foto?: string;
}
