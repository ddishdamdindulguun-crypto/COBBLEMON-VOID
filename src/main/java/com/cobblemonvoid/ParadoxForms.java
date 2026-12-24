package com.cobblemonvoid;

import com.cobblemon.mod.common.api.Priority;
import com.cobblemon.mod.common.api.events.CobblemonEvents;
import com.cobblemon.mod.common.api.pokemon.PokemonSpecies;
import com.cobblemon.mod.common.pokemon.Pokemon;
import com.cobblemon.mod.common.pokemon.Species;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.world.item.ItemStack;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Paradox form changes, Giratina-style: Crunching Jaw changes form while holding a fossil,
 * Iron Craft changes mode while holding a Z-Crystal. Taking the item away reverts to the base form.
 */
public final class ParadoxForms {
    private ParadoxForms() {}

    private static final String JAW = "crunchingjaw";
    private static final String IRON = "ironcraft";

    // fossil keyword in the item id -> form species id (checked in order)
    private static final Map<String, String> FOSSILS = new LinkedHashMap<>();
    // Z-Crystal type prefix in the item id -> mode species id
    private static final Map<String, String> Z_MODES = new LinkedHashMap<>();

    static {
        FOSSILS.put("amber", "wyvernformcrunchingjaw");
        FOSSILS.put("helix", "tentacleformcrunchingjaw");
        FOSSILS.put("dome", "mandibleformcrunchingjaw");
        FOSSILS.put("root", "blindformcrunchingjaw");
        FOSSILS.put("claw", "cleverformcrunchingjaw");
        FOSSILS.put("skull", "blastformcrunchingjaw");
        FOSSILS.put("shield", "hammerformcrunchingjaw");
        FOSSILS.put("armor", "hammerformcrunchingjaw");
        FOSSILS.put("hammer", "hammerformcrunchingjaw");
        FOSSILS.put("plume", "dodoformcrunchingjaw");
        FOSSILS.put("shell", "jawformcrunchingjaw");
        FOSSILS.put("cover", "jawformcrunchingjaw");
        FOSSILS.put("sail", "icicleformcrunchingjaw");
        FOSSILS.put("jaw", "bruteformcrunchingjaw");

        Z_MODES.put("normalium", "sonarmodeironcraft");
        Z_MODES.put("firium", "flamemodeironcraft");
        Z_MODES.put("waterium", "transportmodeironcraft");
        Z_MODES.put("electrium", "warpmodeironcraft");
        Z_MODES.put("grassium", "spreadmodeironcraft");
        Z_MODES.put("icium", "wildmodeironcraft");
        Z_MODES.put("fightinium", "rushmodeironcraft");
        Z_MODES.put("poisonium", "psionicmodeironcraft");
        Z_MODES.put("groundium", "workermodeironcraft");
        Z_MODES.put("flyinium", "beammodeironcraft");
        Z_MODES.put("buginium", "spinemodeironcraft");
        Z_MODES.put("rockium", "cleavemodeironcraft");
        Z_MODES.put("ghostium", "snipermodeironcraft");
        Z_MODES.put("dragonium", "bombermodeironcraft");
        Z_MODES.put("darkinium", "stealthmodeironcraft");
        Z_MODES.put("steelium", "stimmodeironcraft");
    }

    public static void init() {
        java.util.function.Consumer<com.cobblemon.mod.common.api.events.pokemon.HeldItemEvent.Post> handler =
                (com.cobblemon.mod.common.api.events.pokemon.HeldItemEvent.Post event) -> update(event.getPokemon());
        CobblemonEvents.HELD_ITEM_POST.subscribe(Priority.NORMAL, handler);
    }

    private static String id(Species s) {
        return s.getName().toLowerCase().replaceAll("[^a-z0-9]", "");
    }

    private static String itemPath(ItemStack stack) {
        if (stack == null || stack.isEmpty()) return "";
        return BuiltInRegistries.ITEM.getKey(stack.getItem()).getPath();
    }

    static void update(Pokemon pokemon) {
        String current = id(pokemon.getSpecies());
        String held = itemPath(pokemon.heldItem());
        String target = null;

        if (current.equals(JAW) || current.endsWith("formcrunchingjaw")) {
            target = JAW;
            if (held.contains("fossil") || held.contains("amber")) {
                for (Map.Entry<String, String> e : FOSSILS.entrySet()) {
                    if (held.contains(e.getKey())) { target = e.getValue(); break; }
                }
            }
        } else if (current.equals(IRON) || current.endsWith("modeironcraft")) {
            target = IRON;
            for (Map.Entry<String, String> e : Z_MODES.entrySet()) {
                if (held.startsWith(e.getKey())) { target = e.getValue(); break; }
            }
        }
        if (target == null || target.equals(current)) return;

        Species species = PokemonSpecies.INSTANCE.getByName(target);
        if (species == null) return;
        pokemon.setSpecies(species);
        pokemon.updateAspects();
    }
}
