# Modeling guide - Cobblemon Void

Thank you for helping! This mod is free and non-commercial. Models are made in **Blockbench** and loaded by Cobblemon (Minecraft 1.21.1, Fabric).

## What to make
1. A **Bedrock Entity** model in Blockbench (File > New > Bedrock Entity).
2. A **texture** PNG painted on the model (box UV; 64x64 is a good default, bigger is fine).
3. **Animations**, named exactly:
   - `animation.<name>.ground_idle` - looping idle (about 3-4 s, subtle breathing/sway)
   - `animation.<name>.ground_walk` - looping walk cycle (about 0.8 s)
   - `animation.<name>.cry` - optional, plays when sent out (about 1.3 s, non-looping)
   (`<name>` = the lowercase Pokemon name, e.g. `pawnut`.)

## Rules that avoid crashes
- Use a bone named **`root`** as the top parent; put all other bones inside it.
- Give every moving part its own bone (e.g. `body`, `head`, `arm_left`, `arm_right`, `leg_left`, `leg_right`, plus tails/leaves). Animations may only use bones that exist.
- Keep the model facing **north (-Z)** in Blockbench, standing with feet at Y = 0.
- Keep proportions reasonable: about 16 units = 1 Minecraft block. Sedimite (about 19 units tall) is the reference for a small Pokemon.
- Avoid zero-thickness cubes (width or height of 0).

## What to send back
- `<name>.geo.bbmodel` (the editable project) **and** the exports from File > Export:
  - Bedrock Geometry -> `<name>.geo.json`
  - the texture `<name>.png`
  - Animations -> `<name>.animation.json`
Send them to the project owner; they will be wired into the mod.

## Credit and license
Your name will be credited in the mod. Models are used under the mod's free, non-commercial terms - please agree with the project owner on the license before sending.
Pokemon designs belong to their original creators (design cards are by Pokedex Fillers and are used with permission only).

## Example
See Sedimite: `models/sedimite/sedimite.geo.json`, `animations/sedimite/sedimite.animation.json`, `posers/sedimite.json`.
