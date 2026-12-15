# Cobblemon JoJo Aeronautics - Minecraft Bedrock Add-on

A Minecraft Bedrock Edition behavior and resource add-on that brings JoJo's Bizarre Adventure inspired Stand bosses, menacing mobs, and steampunk factory-style weapons into your worlds, re-creating the themes of Cobblemon, Create and Create: Aeronautics as custom Bedrock content with two powerful bosses, two naturally spawning monsters, and craftable new weapons and summon items.

Note: Cobblemon, Create and Create: Aeronautics are Java Edition mods and cannot run on Bedrock. This add-on re-creates their themes as original Bedrock content.

## Content

Bosses (summoned with items):
- Requiem Stand - 300 HP, knockback immune, walks over lava, summoned by holding a Requiem Disc
- Cog Golem - 180 HP, highly knockback resistant, summoned by holding a Cog Controller

Mobs (spawn naturally on the surface at night in Overworld biomes):
- Stand Arrow Wraith - drops bones and rarely a Stand Arrow
- Cog Creeper - drops Cog Cores and gunpowder

Items:
- Stand Arrow - crafting material, dropped by wraiths and the Requiem Stand
- Requiem Disc - summons the Requiem Stand boss
- Cog Controller - summons the Cog Golem boss
- Cog Core - crafting material for the Cog Blade and Requiem Disc
- Stand Gauntlet - weapon, 9 damage, 1200 durability, slows targets on hit with a chance of an "ORA ORA ORA!" critical burst, grants Speed on use
- Cog Blade - weapon, 7 damage, 900 durability, grants Strength on use with a chance of a steam burst on hit

## Install

1. Get the `.mcaddon` package for this add-on.
2. Open the `.mcaddon` file on a device running Minecraft Bedrock Edition 1.26.40 or newer; it imports both packs automatically.
3. Create or edit a world and enable both the "Menacing Realms Add-on" behavior pack and the "Menacing Realms Resources" resource pack.
4. Enable the Beta APIs experiment (Script API) if your game prompts for it, since the add-on uses a script module.

## Use

1. Survive the night: Cog Creepers and Stand Arrow Wraiths spawn naturally in darkness on the surface.
2. Collect Cog Cores from Cog Creepers and a Stand Arrow from a Wraith.
3. Craft a Cog Core (iron ingot + redstone + copper ingot, yields 2).
4. Craft the Cog Blade (two Cog Cores vertically over an iron ingot) or the Stand Gauntlet (Stand Arrow + diamond over two iron ingots).
5. Craft the Requiem Disc (Stand Arrow + Cog Core + diamond + gold ingot) when you feel ready.
6. Hold a Cog Controller to summon the Cog Golem boss, or hold a Requiem Disc to summon the Requiem Stand boss. Summons have a cooldown and announce the boss with an on-screen title and a chat message.
7. Defeat the bosses for their loot: diamonds, Stand Arrows and more.

## Textures

Custom PNG textures should be placed at `MenacingRealms_RP/textures/items/` (stand_arrow, requiem_disc, cog_controller, cog_core, stand_weapon, cog_blade) and `MenacingRealms_RP/textures/entity/` (stand_requiem, stand_golem, stand_arrow_wraith, cog_creeper). Without them, items and entities use vanilla-style placeholders but everything remains fully functional.

## Requirements

- Minecraft Bedrock Edition 1.26.40+
- Behavior pack and resource pack both enabled on the world
- Script API / Beta APIs experiment enabled if prompted

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/39173965-4795-49f2-8186-85526822cee5?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=39173965-4795-49f2-8186-85526822cee5
