# FAMILY LIFE REBIRTH

**FAMILY LIFE REBIRTH** es un simulador 3D de vida familiar para Android. El jugador vive la experiencia desde una perspectiva en primera persona dentro de un mundo familiar colorido e interactivo.

REBIRTH es la evolución del proyecto original: conserva sus sistemas, personajes, escenas y progreso existentes mientras incorpora mejoras gráficas y tecnologías nuevas de forma incremental. No es una reconstrucción desde cero.

## Información del juego

- **Nombre:** FAMILY LIFE REBIRTH
- **Género:** simulación de vida familiar.
- **Perspectiva:** primera persona.
- **Plataforma objetivo:** Android.
- **Estilo visual:** mundo 3D colorido.
- **Experiencia principal:** explorar los espacios del juego e interactuar con personajes, objetos y sistemas de la vida familiar.
- **Objetivo de desarrollo:** ampliar la experiencia sin perder la identidad ni el contenido heredado del proyecto.

## Objetivos técnicos

- Optimizar el rendimiento para dispositivos móviles, tomando como referencia equipos con 6 GB de RAM.
- Mantener controles táctiles cómodos y una experiencia estable en Android.
- Mejorar progresivamente la calidad visual y la interacción del mundo 3D.
- Conservar la compatibilidad con los sistemas y el progreso existentes.

## Base tecnológica

- React + TypeScript + Vite
- Three.js para el mundo 3D
- Capacitor para Android
- Rapier disponible para física 3D
- GitHub Actions para generar el APK de depuración

## Principios de desarrollo

- Inspeccionar y reutilizar los sistemas existentes antes de modificarlos.
- Modernizar progresivamente sin eliminar funcionalidades antiguas.
- Mantener compatibilidad con el identificador Android existente.
- Probar cada cambio y no presentar funciones incompletas como terminadas.
- Priorizar funciones completas, estabilidad y rendimiento móvil.

## Compilar localmente

```bash
npm install
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
```

## Descargar el APK desde GitHub Actions

1. Abre la pestaña **Actions** del repositorio.
2. Selecciona **Build FAMILY LIFE APK**.
3. Abre la ejecución exitosa más reciente.
4. Descarga el artefacto `FAMILY-LIFE-debug-apk`.

**FAMILY LIFE REBIRTH** mantiene la esencia del simulador familiar original y continúa evolucionando mediante mejoras graduales.
