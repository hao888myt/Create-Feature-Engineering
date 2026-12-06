ServerEvents.tags("block", event => {
    // 苍绿催化体
    event.add("minecraft:needs_diamond_tool", "create_feature_engineering:paltaeria_catalyst")
    event.add("minecraft:mineable/pickaxe", "create_feature_engineering:paltaeria_catalyst")

    let magnetic_anvil = [
        "anvilcraft:neoforge",
        "anvilcraftextrapower:llama_anvil"
    ].forEach(anvil => {
        event.remove("anvilcraft:non_magnetic", anvil)
    })

    let faucet_fillable = [
        "create:fluid_tank",
        "create:creative_fluid_tank",
        "create_connected:fluid_vessel",
        "create_connected:creative_fluid_vessel",
        "fluidlogistics:multi_fluid_tank",
        "fluidlogistics:horizontal_multi_fluid_tank",
        "fluidlogistics:infinite_fluid_tank",
        "createdieselgenerators:canister",
        "createdieselgenerators:oil_barrel",
        "fluidlogistics:fluid_inventory_access_port",
        "fluidlogistics:multi_fluid_access_port",
        "createaddition:liquid_blaze_burner",
        "create_fantasizing:diamond_fluid_barrel",
        "create_fantasizing:gold_fluid_barrel",
        "create_fantasizing:zinc_fluid_barrel",
        "create_fantasizing:copper_fluid_barrel",
        "fluidlogistics:copper_basket",
        "create:spout",
        "fluidlogistics:mechanical_fluid_gun",
        "create:item_drain",
        "vintageimprovements:vacuum_chamber",
        "ratatouille:compost_tower",

        "anvilcraft:fluid_tank",
        "anvilcraft:large_fluid_tank",
        "anvilcraft:storage_fluid_port",
        "anvilcraft:storage_port_consolidator",
        "anvilcraft:menger_sponge",
        "anvilcraft:drain",
        "anvilcraft:auto_enchanting_table",
        "anvilcraft:large_cauldron",
        "anvilcraft:fish_tank",
        "anvilcraft:celestial_forging_anvil_fluid_interface",
        "anvilcraft_pigsplus:electric_enchanting_table",

        "starbunclemania:fluid_jar",
        "starbunclemania:fluid_sourcelink",

        "spectrum:fusion_shrine_basalt",
        "spectrum:fusion_shrine_calcite",
    ]

    faucet_fillable.forEach(block => {
        event.add("fluidlogistics:faucet_fillable", block)
    })

    let drawers = [
        "storagedrawers:compacting_drawers_2",
        "storagedrawers:compacting_drawers_3",

        "storagedrawers:compacting_half_drawers_2",
        "storagedrawers:compacting_half_drawers_3",
    ].forEach(drawer => {
        event.add("storagedrawers:drawers", drawer)

        if (drawer.includes("half")) {
            event.add("storagedrawers:half_drawers", drawer)
        } else {
            event.add("storagedrawers:full_drawers", drawer)
        }
    })

    let harvest = [
        "spectrum:glistering_melon"
    ].forEach(block => {
        event.add("ars_nouveau:harvest/fellable", block)
        event.add("ars_nouveau:whirlisprig/greatly_likes", block)
    })

    let golem_cluster = [
        "spectrum:topaz_cluster",
        "spectrum:citrine_cluster",
        "spectrum:onyx_cluster",
        "spectrum:moonstone_cluster"
    ].forEach(block => {
        event.add("ars_nouveau:golem/cluster", block)
    })

    let golem_budding = [
        "spectrum:budding_topaz",
        "spectrum:budding_citrine",
        "spectrum:budding_onyx",
        "spectrum:budding_moonstone"
    ].forEach(block => {
        event.add("ars_nouveau:golem/budding", block)
    })

    let ruin_conversion = [
        "anvilcraft:sturdy_deepslate"
    ].forEach(block => {
        event.add("spectrum:decay/ruin_conversions", block)
    })

    let gem_blocks = [
        "minecraft:emerald_block",
        "anvilcraft:ruby_block",
        "anvilcraft:sapphire_block",
        "anvilcraft:topaz_block"
    ].forEach(block => {
        event.add("anvilcraft:gem_blocks", block)
    })

    let tank_interact = [
        "create:fluid_tank",
        "create_connected:fluid_vessel",
        "fluidlogistics:multi_fluid_tank",
        "fluidlogistics:horizontal_multi_fluid_tank",
        "createdieselgenerators:oil_barrel",
        "createdieselgenerators:canister",
    ].forEach(block => {
        event.add("create_feature_engineering:create_tank_interactable", block)
    })
})
