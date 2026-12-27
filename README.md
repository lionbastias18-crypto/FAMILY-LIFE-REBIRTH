# FAMILY-LIFE REBIRTH

Simulador 3D de vida familiar para Android. REBIRTH es la nueva etapa del proyecto: conserva los sistemas, personajes, escenas y progreso existentes mientras incorpora mejoras gráficas 3D y nuevas tecnologías de forma incremental.

## Identidad del proyecto
- Nombre del juego: FAMILY-LIFE REBIRTH
- Objetivo de hardware: dispositivos con 6 GB de RAM.
- Compatibilidad: mantener la base y los sistemas heredados; no reconstruir desde cero.
- El objetivo de 6 GB de RAM es una referencia de desarrollo y optimización, no un requisito de consumo de memoria.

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

REBIRTH conserva el proyecto anterior y evoluciona su tecnología gradualmente.
