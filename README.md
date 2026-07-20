## Tecnologías utilizadas

- Ionic Framework 8 + Angular 18 (standalone components, sin NgModules)
- Capacitor Preferences (persistencia clave-valor, recomendado por el
  profesor en la ayudantía en lugar de SQLite)
- Capacitor Camera (captura de fotografías)
- Angular Reactive Forms (validación de formularios)
- Angular DatePipe nativo (formateo de fechas)

## Pasos para crear el proyecto desde cero (referencia)

Estos son los comandos utilizados como base del proyecto (puede
ejecutarlos usando la extensión WebNative de VS Code o directamente
por terminal, como se explica en la ayudantía):

```bash
ionic start avisos-comunitarios blank --type=angular
cd avisos-comunitarios

# Instalación de los plugins de Capacitor necesarios
npm install @capacitor/preferences
npm install @capacitor/camera

# Sincronizar Capacitor (necesario si se agregan plataformas nativas)
npx cap sync
```

src/app/
├── app.component.ts
├── app.routes.ts
├── models/
│   └── aviso.model.ts
├── services/
│   └── aviso.service.ts
├── components/
│   ├── aviso-item/
│   ├── aviso-list/
│   └── confirmar-eliminar-modal/
└── pages/
    ├── inicio/
    └── crear-aviso/
```

## Ejecución en entorno web

```bash
ionic serve
```

## Ejecución en Android

```bash
ionic build
npx cap add android
npx cap sync android
npx cap open android
```

> Nota: la cámara requiere ejecutarse en un dispositivo real o
> emulador Android para funcionar completamente; en el navegador web
> Capacitor usa una implementación de respaldo (input file) según el
> navegador.


