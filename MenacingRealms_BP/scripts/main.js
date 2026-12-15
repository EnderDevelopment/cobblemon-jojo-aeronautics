import { world, system, EntityDamageCause } from "@minecraft/server";

const BOSS_SUMMON_COMMAND = "!requiem";
const GOLEM_SUMMON_COMMAND = "!golem";
const COOLDOWN_TICKS = 100;

const playerCooldowns = new Map();

function getCooldown(playerId) {
  const last = playerCooldowns.get(playerId) ?? -COOLDOWN_TICKS;
  const now = system.currentTick;
  playerCooldowns.set(playerId, now);
  return now - last >= COOLDOWN_TICKS;
}

function bossBarAnnounce(name, player) {
  player.onScreenDisplay.setTitle({ title: "§c" + name, subtitle: "§7An ancient Stand awakens", stayDuration: 80, fadeInDuration: 10, fadeOutDuration: 10 });
  world.sendMessage("§8[§cMenacing§8] §e" + player.name + " has awakened §c" + name + "§e!");
}

system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    const inventory = player.getComponent("minecraft:inventory");
    if (!inventory) continue;
    const container = inventory.container;
    for (let i = 0; i < container.size; i++) {
      const item = container.getItem(i);
      if (!item) continue;
      if (item.typeId === "menacing:requiem_disc" && getCooldown(player.id)) {
        player.dimension.spawnEntity("menacing:stand_requiem", player.location);
        bossBarAnnounce("Requiem Stand", player);
      }
      if (item.typeId === "menacing:cog_controller" && getCooldown(player.id)) {
        player.dimension.spawnEntity("menacing:stand_golem", player.location);
        bossBarAnnounce("Cog Golem", player);
      }
    }
  }
}, 40);

world.afterEvents.itemUse.subscribe((event) => {
  const player = event.source;
  const item = event.itemStack;
  if (item.typeId === "menacing:stand_weapon" && getCooldown(player.id)) {
    player.runCommand("effect @s speed 10 1 true");
    player.onScreenDisplay.setActionBar("§7The Stand echoes through you - §bSpeed granted");
  }
  if (item.typeId === "menacing:cog_blade" && getCooldown(player.id)) {
    player.runCommand("effect @s strength 10 1 true");
    player.onScreenDisplay.setActionBar("§7Steam surges - §6Strength granted");
  }
});

world.afterEvents.entityHurt.subscribe((event) => {
  const source = event.damageSource.damagingEntity;
  if (!source || source.typeId !== "minecraft:player") return;
  const item = source.getComponent("minecraft:equippable")?.getEquipment("Mainhand");
  if (!item) return;
  const target = event.hurtEntity;
  if (item.typeId === "menacing:stand_weapon") {
    target.runCommand(`effect @s slowness 3 2 true`);
    if (Math.random() < 0.25) {
      target.dimension.spawnParticle("minecraft:critical_hit_emitter", target.location);
      source.onScreenDisplay.setActionBar("§cORA ORA ORA!");
    }
  }
  if (item.typeId === "menacing:cog_blade" && Math.random() < 0.2) {
    target.dimension.spawnParticle("minecraft:critical_hit_emitter", target.location);
    source.onScreenDisplay.setActionBar("§6CLANG! Steam burst!");
  }
});

world.afterEvents.entityDie.subscribe((event) => {
  const deadEntity = event.deadEntity;
  if (deadEntity.typeId === "menacing:stand_requiem") {
    world.sendMessage("§8[§cMenacing§8] §7The Requiem Stand has been silenced.");
  }
  if (deadEntity.typeId === "menacing:stand_golem") {
    world.sendMessage("§8[§cMenacing§8] §7The Cog Golem grinds to a halt.");
  }
});
