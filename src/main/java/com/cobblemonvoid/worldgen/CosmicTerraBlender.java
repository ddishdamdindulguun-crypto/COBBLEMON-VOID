package com.cobblemonvoid.worldgen;

import com.cobblemonvoid.CobblemonVoid;
import com.mojang.datafixers.util.Pair;
import net.minecraft.core.Registry;
import net.minecraft.core.registries.Registries;
import net.minecraft.resources.ResourceKey;
import net.minecraft.world.level.biome.Biome;
import net.minecraft.world.level.biome.Biomes;
import net.minecraft.world.level.biome.Climate;
import net.minecraft.world.level.block.Blocks;
import net.minecraft.world.level.levelgen.SurfaceRules;
import terrablender.api.Region;
import terrablender.api.RegionType;
import terrablender.api.Regions;
import terrablender.api.SurfaceRuleManager;
import terrablender.api.TerraBlenderApi;

import java.util.function.Consumer;

/** Registers the Corrupted Cosmic Wastes biome in the Overworld through TerraBlender. */
public class CosmicTerraBlender implements TerraBlenderApi {
    public static final ResourceKey<Biome> COSMIC_WASTES =
            ResourceKey.create(Registries.BIOME, CobblemonVoid.id("cosmic_wastes"));

    @Override
    public void onTerraBlenderInitialized() {
        Regions.register(new CosmicRegion());
        SurfaceRuleManager.addSurfaceRules(SurfaceRuleManager.RuleCategory.OVERWORLD, CobblemonVoid.MOD_ID, surfaceRules());
    }

    private static SurfaceRules.RuleSource surfaceRules() {
        SurfaceRules.RuleSource top = SurfaceRules.state(Blocks.BLACKSTONE.defaultBlockState());
        SurfaceRules.RuleSource under = SurfaceRules.state(Blocks.DEEPSLATE.defaultBlockState());
        return SurfaceRules.ifTrue(SurfaceRules.isBiome(COSMIC_WASTES), SurfaceRules.sequence(
                SurfaceRules.ifTrue(SurfaceRules.ON_FLOOR, top),
                SurfaceRules.ifTrue(SurfaceRules.UNDER_FLOOR, under)));
    }

    public static class CosmicRegion extends Region {
        public CosmicRegion() {
            super(CobblemonVoid.id("overworld"), RegionType.OVERWORLD, 2);
        }

        @Override
        public void addBiomes(Registry<Biome> registry, Consumer<Pair<Climate.ParameterPoint, ResourceKey<Biome>>> mapper) {
            // Replaces Dark Forest areas inside this region with the Cosmic Wastes.
            this.addModifiedVanillaOverworldBiomes(mapper, builder -> builder.replaceBiome(Biomes.DARK_FOREST, COSMIC_WASTES));
        }
    }
}
