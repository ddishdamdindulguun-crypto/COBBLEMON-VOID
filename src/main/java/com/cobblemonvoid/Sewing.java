package com.cobblemonvoid;

import com.cobblemon.mod.common.Cobblemon;
import com.cobblemon.mod.common.pokemon.Pokemon;
import net.fabricmc.fabric.api.event.lifecycle.v1.ServerTickEvents;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.item.ItemStack;

/**
 * Sewing: a Grantula in your party occasionally knits a Grantula Sweater and hands it to you.
 * A Pokemon holding a Grantula Sweater slowly gains friendship.
 */
public final class Sewing {
    private Sewing() {}

    private static final int INTERVAL_TICKS = 6000; // 5 minutes
    private static final double SEW_CHANCE = 0.25;

    public static void init() {
        ServerTickEvents.END_SERVER_TICK.register(server -> {
            if (server.getTickCount() % INTERVAL_TICKS != 0) return;
            for (ServerPlayer player : server.getPlayerList().getPlayers()) {
                try {
                    tick(player);
                } catch (Throwable ignored) {
                    // never let a Cobblemon API hiccup crash the server
                }
            }
        });
    }

    private static void tick(ServerPlayer player) {
        boolean hasGrantula = false;
        for (Pokemon pokemon : Cobblemon.INSTANCE.getStorage().getParty(player)) {
            if (pokemon == null) continue;
            String name = pokemon.getSpecies().getName().toLowerCase().replaceAll("[^a-z0-9]", "");
            if (name.equals("grantula")) hasGrantula = true;
            ItemStack held = pokemon.heldItem();
            if (held != null && !held.isEmpty()
                    && BuiltInRegistries.ITEM.getKey(held.getItem()).getPath().equals("grantula_sweater")) {
                pokemon.incrementFriendship(1, true);
            }
        }
        if (hasGrantula && player.getRandom().nextDouble() < SEW_CHANCE) {
            ItemStack sweater = new ItemStack(BuiltInRegistries.ITEM.get(CobblemonVoid.id("grantula_sweater")));
            if (!player.getInventory().add(sweater)) player.drop(sweater, false);
            player.displayClientMessage(net.minecraft.network.chat.Component.literal("Your Grantula knitted a Grantula Sweater!"), true);
        }
    }
}
