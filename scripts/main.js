import { system, world } from "@minecraft/server";

const activeCameras = new Map();

function send(player, message) {
  player.sendMessage(`§b[ZERO REPLAY] §f${message}`);
}

function stopCameraTask(player) {
  const current = activeCameras.get(player.id);
  if (current?.taskId !== undefined) {
    system.clearRun(current.taskId);
  }
  activeCameras.delete(player.id);
}

function aimAtPlayer(player, cameraLocation) {
  const target = player.getHeadLocation();
  player.camera.setCamera("minecraft:free", {
    location: cameraLocation,
    facingLocation: target
  });
}

function getBehindPosition(player, distance, height) {
  const position = player.location;
  const yaw = player.getRotation().y * Math.PI / 180;
  return {
    x: position.x - Math.sin(yaw) * distance,
    y: position.y + height,
    z: position.z + Math.cos(yaw) * distance
  };
}

function startFree(player) {
  stopCameraTask(player);
  aimAtPlayer(player, getBehindPosition(player, 6, 3));
  activeCameras.set(player.id, { mode: "free" });
  send(player, "FREE activada: toma fija detrás del jugador.");
}

function startFollow(player) {
  stopCameraTask(player);

  const taskId = system.runInterval(() => {
    try {
      aimAtPlayer(player, getBehindPosition(player, 5.5, 2.5));
    } catch {
      stopCameraTask(player);
    }
  }, 2);

  activeCameras.set(player.id, { mode: "follow", taskId });
  send(player, "FOLLOW activado: cámara de seguimiento.");
}

function startOrbit(player) {
  stopCameraTask(player);

  const state = { mode: "orbit", angle: 0, taskId: undefined };
  state.taskId = system.runInterval(() => {
    try {
      const center = player.location;
      state.angle = (state.angle + 1) % 360;
      const radians = state.angle * Math.PI / 180;
      const radius = 6;

      aimAtPlayer(player, {
        x: center.x + Math.cos(radians) * radius,
        y: center.y + 2.7,
        z: center.z + Math.sin(radians) * radius
      });
    } catch {
      stopCameraTask(player);
    }
  }, 1);

  activeCameras.set(player.id, state);
  send(player, "ORBIT activado: giro de aproximadamente 20 grados por segundo.");
}

function restoreCamera(player) {
  stopCameraTask(player);
  try {
    player.camera.clear();
    send(player, "Cámara normal restaurada.");
  } catch {
    send(player, "No se pudo restaurar la cámara. Sal y vuelve a entrar al mundo.");
  }
}

function showHelp(player) {
  send(player, "COMANDOS:");
  send(player, "/scriptevent zero_replay:help");
  send(player, "/scriptevent zero_replay:camera free");
  send(player, "/scriptevent zero_replay:camera follow");
  send(player, "/scriptevent zero_replay:camera orbit");
  send(player, "/scriptevent zero_replay:camera stop");
  send(player, "Usa el grabador de pantalla de Android para guardar el vídeo.");
}

system.afterEvents.scriptEventReceive.subscribe((event) => {
  if (event.id !== "zero_replay:help" && event.id !== "zero_replay:camera") return;

  const player = event.sourceEntity;
  if (!player || player.typeId !== "minecraft:player") return;

  const action = event.id === "zero_replay:help"
    ? "help"
    : event.message.trim().toLowerCase();

  system.run(() => {
    if (!player.isValid()) return;

    switch (action) {
      case "help":
        showHelp(player);
        break;
      case "free":
        startFree(player);
        break;
      case "follow":
        startFollow(player);
        break;
      case "orbit":
        startOrbit(player);
        break;
      case "stop":
        restoreCamera(player);
        break;
      default:
        send(player, "Acción desconocida. Ejecuta /scriptevent zero_replay:help");
    }
  });
});

world.afterEvents.playerLeave.subscribe((event) => {
  const current = activeCameras.get(event.playerId);
  if (current?.taskId !== undefined) {
    system.clearRun(current.taskId);
  }
  activeCameras.delete(event.playerId);
});
