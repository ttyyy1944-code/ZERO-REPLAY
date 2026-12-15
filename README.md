# ZERO REPLAY

Cinematic camera prototype for Minecraft Bedrock Android.

**Target tested by design:** Minecraft Bedrock 1.21.111.1 (arm64). Actual runtime compatibility still needs an in-game test.

## Current prototype (v0.2)

- `free`: fixed elevated camera behind the player.
- `follow`: camera follows the player.
- `orbit`: camera circles the player.
- `stop`: clears the scripted camera and restores the normal view.
- `help`: prints the command list in chat.

## Commands

Run these in the Minecraft chat (cheats must be enabled):

```mcfunction
/scriptevent zero_replay:help
/scriptevent zero_replay:camera free
/scriptevent zero_replay:camera follow
/scriptevent zero_replay:camera orbit
/scriptevent zero_replay:camera stop
```

The custom actions are arguments to Minecraft's built-in `/scriptevent` command. A normal behavior pack cannot register arbitrary new slash commands with native autocomplete.

## Install

1. Download the `.mcpack` artifact from the latest successful **Build ZERO REPLAY** workflow.
2. Open the downloaded file with Minecraft.
3. Create a test world and activate **ZERO REPLAY** under Behavior Packs.
4. Enable cheats for the test world.
5. Enter the world and run `/scriptevent zero_replay:help`.

## Important limitations

- This is a live camera controller, not a replay recorder. It does not save historical player/world state or reconstruct a past session.
- Record the actual video with Android's screen recorder.
- `free` currently creates a fixed camera position; joystick-controlled free-flight is not implemented yet.
- Keyframe timeline/editor and path playback are planned, not implemented.
- HUD hiding is not implemented yet.
- Camera behavior and the declared Script API dependency must be verified on the target device/version.

## Project structure

- `manifest.json`: Bedrock behavior pack manifest.
- `scripts/main.js`: Script API camera controller.
- `.github/workflows/build.yml`: packages the root behavior-pack files as a `.mcpack` artifact.
