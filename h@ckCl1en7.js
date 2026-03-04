// Global Toggles
let killaura = false;
let scaffold = false;
let aimbot = false;

// 1. THE HELP INTERFACE
player.onChat(".menu", function () {
    player.say("§l§6--- PEAK HACK MENU ---");
    player.say("§b.god §7- Gear 5 + Immortality");
    player.say("§b.ka §7- Toggle KillAura (5-block radius)");
    player.say("§b.aim §7- Toggle Aimbot (Pull mobs to crosshair)");
    player.say("§b.scaf §7- Toggle Scaffold (Auto-bridge)");
    player.say("§b.boom §7- Instant High Damage Punch");
    player.say("§b.vanish §7- Invisibility + No Particles");
});

// 2. GOD MODE (GEAR 5 PEAK)
player.onChat(".god", function () {
    player.say("§f§lTRANSFORMING...");
    let effects = [
        "resistance 99999 4 true", 
        "strength 99999 255 true",
        "speed 99999 20 true",
        "regeneration 99999 255 true",
        "haste 99999 255 true"
    ];
    for (let e of effects) { player.execute("effect @s " + e); }
    player.execute("ability @s mayfly true"); // Flight
});

// 3. KILL AURA & AIMBOT LOOP
loops.forever(function () {
    if (killaura) {
        // Damages everything around you instantly
        player.execute("damage @e[type=!player,r=6] 50");
        player.execute("particle minecraft:critical_hit_emitter ~ ~1 ~");
    }
    
    if (aimbot) {
        // Teleports the nearest mob to where you are looking (3 blocks away)
        player.execute("tp @e[type=!player,c=1,r=20] ^ ^1 ^3");
    }

    if (scaffold) {
        // Places a block below you if there is air
        if (blocks.testForBlock(AIR, pos(0, -1, 0))) {
            blocks.place(WHITE_CONCRETE, pos(0, -1, 0));
        }
    }
});

// 4. TOGGLES
player.onChat(".ka", function () {
    killaura = !killaura;
    player.say("§cKillAura: " + (killaura ? "§aON" : "§cOFF"));
});

player.onChat(".aim", function () {
    aimbot = !aimbot;
    player.say("§cAimbot: " + (aimbot ? "§aON" : "§cOFF"));
});

player.onChat(".scaf", function () {
    scaffold = !scaffold;
    player.say("§cScaffold: " + (scaffold ? "§aON" : "§cOFF"));
});

// 5. HIGH DAMAGE (NUKE PUNCH)
player.onChat(".boom", function () {
    player.execute("execute @e[type=!player,r=10] ~ ~ ~ summon lightning_bolt");
    player.execute("damage @e[type=!player,r=10] 1000");
    player.say("§4§lDIVINE DEPARTURE!");
});
