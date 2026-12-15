# ZERO REPLAY — Guía rápida (español)

## Descargar el addon

1. Abre la pestaña **Actions** del repositorio.
2. Entra en la ejecución más reciente de **Build ZERO REPLAY** que tenga estado verde.
3. Baja hasta **Artifacts**.
4. Descarga `ZERO_REPLAY-mcpack`.
5. Extrae el ZIP descargado si Android lo muestra como ZIP; dentro estará `ZERO_REPLAY.mcpack`.
6. Abre `ZERO_REPLAY.mcpack` con Minecraft.

## Activarlo

1. Crea un mundo de prueba.
2. En **Packs de comportamiento**, activa **ZERO REPLAY**.
3. Activa los trucos.
4. Entra al mundo y abre el chat.

## Comandos

```mcfunction
/scriptevent zero_replay:help
/scriptevent zero_replay:camera free
/scriptevent zero_replay:camera follow
/scriptevent zero_replay:camera orbit
/scriptevent zero_replay:camera stop
```

## Qué hace esta versión

- FREE: coloca una cámara fija detrás y encima del jugador.
- FOLLOW: mantiene la cámara detrás del jugador.
- ORBIT: gira alrededor del jugador.
- STOP: restaura la cámara normal.

## Qué todavía no hace

No graba partidas para reproducirlas después, no tiene editor de keyframes, ni vuelo libre controlado por joystick, ni ocultación del HUD. Para guardar vídeo, usa el grabador de pantalla de Android.

Si Minecraft no importa el pack o aparece un error, comparte una captura del mensaje y el contenido del registro de errores si está disponible.
