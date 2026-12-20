MaltoseEvents.researchPack(event => {
    let research_packs = {
        conveying: { color: "#81868A", name: "传动", disable_hsv: true },
        logistics: { color: "#3C3F40", name: "物流", disable_hsv: true },
        fluid: { color: "#bf5935", name: "流体", disable_hsv: false },
        smart: { color: "#E8B74D", name: "智能", disable_hsv: false },
        chemical: { color: "#94C2E6", name: "化学", disable_hsv: false },
        electrical: { color: "#3077D4", name: "电磁", disable_hsv: false },
        package: { color: "#6B4F30", name: "包裹", disable_hsv: false },
    }

    let priority = 0

    for (let [id, pack] of Object.entries(research_packs)) {
        event.create(`${global.ModPackId}:${id}`)
            .color(pack.color, pack.disable_hsv)
            .priority(priority)
            .name(`${pack.name}研究包`)

        priority += 1
    }
})

MaltoseEvents.research(event => {
    let rp = {
        conveying: `${global.ModPackId}:conveying`,
        logistics: `${global.ModPackId}:logistics`,
        smart: `${global.ModPackId}:smart`,
        fluid: `${global.ModPackId}:fluid`,
        chemical: `${global.ModPackId}:chemical`,
        electrical: `${global.ModPackId}:electrical`,
        package: `${global.ModPackId}:package`
    }

    event.create("conveying")
        .name("传动研究包")
        .icon('anvilcraft_maltose_plus:research_pack[anvilcraft_maltose_plus:research_pack_id="create_feature_engineering:conveying"]')
        .pack('create:andesite_alloy', 16)
        .unlockRecipe("create_feature_engineering:conveying")

    event.create("harvester_plough")
        .name("开垦与收割")
        .icon("create:mechanical_harvester")
        .pack(rp.conveying, 8, 100)
        .unlockRecipe([
            "minecraft:kjs/create_mechanical_harvester",
            "minecraft:kjs/create_mechanical_plough"
        ])
        .requiresAll("conveying")

    event.create("simple_process")
        .name("简单加工")
        .icon("vintageimprovements:spring_coiling_machine")
        .pack(rp.conveying, 8, 100)
        .unlockRecipe([
            "create:kjs/vintageimprovements_belt_grinder",
            "create:kjs/vintageimprovements_spring_coiling_machine",
            "create:kjs/createaddition_rolling_mill"
        ])
        .requiresAll("conveying")

    event.create("jet_pack")
        .name("喷气背包")
        .icon("create_jetpack:jetpack")
        .pack(rp.conveying, 8, 100)
        .unlockRecipe("minecraft:kjs/create_jetpack_jetpack")
        .requiresAll("conveying")

    event.create("starbuncle_wheel")
        .name("星宝石兽跑轮")
        .icon("ars_creo:starbuncle_wheel")
        .pack(rp.conveying, 8, 100)
        .unlockRecipe("ars_creo:starbuncle_wheel")
        .requiresAll("conveying")

    event.create("butter_cat_engine")
        .name("黄油猫引擎")
        .icon("create_biotech:butter_cat_engine")
        .pack(rp.conveying, 8, 100)
        .unlockRecipe("create:kjs/create_biotech_butter_cat_engine")
        .requiresAll("conveying")

    event.create("power_belt_connector")
        .name("动力传送带")
        .icon("create_biotech:power_belt_connector")
        .pack(rp.conveying, 8, 100)
        .unlockRecipe([
            "create_biotech:item_application/power_belt",
            "create_biotech:item_application/power_belt_using_deployer"
        ])
        .requiresAll("conveying")

    event.create("logistics")
        .name("物流研究包")
        .icon('anvilcraft_maltose_plus:research_pack[anvilcraft_maltose_plus:research_pack_id="create_feature_engineering:logistics"]')
        .pack(rp.conveying, 16, 100)
        .unlockRecipe("create_feature_engineering:logistics")
        .requiresAll("conveying")

    event.create("gantry_carriage")
        .name("起重机")
        .icon("create:gantry_carriage")
        .pack(rp.conveying, 8, 100)
        .pack(rp.logistics, 8, 100)
        .unlockRecipe([
            "create:crafting/kinetics/gantry_carriage",
            "create:crafting/kinetics/gantry_shaft"
        ])
        .requiresAll("logistics")

    event.create("andesite_crate")
        .name("安山板条箱")
        .icon("create_fantasizing:andesite_crate")
        .pack(rp.conveying, 8, 100)
        .pack(rp.logistics, 8, 100)
        .unlockRecipe([
            "create_fantasizing:andesite_crate",
            "create_fantasizing:andesite_crate_alternative",
            "create:kjs/create_fantasizing_andesite_crate"
        ])
        .requiresAll("logistics")

    event.create("cart_assembler")
        .name("矿车装配站")
        .icon("create:cart_assembler")
        .pack(rp.conveying, 8, 100)
        .pack(rp.logistics, 8, 100)
        .unlockRecipe("create:crafting/kinetics/cart_assembler")
        .requiresAll("logistics")

    event.create("block_breaker")
        .name("方块破坏器")
        .icon("anvilcraft_pigsplus:block_breaker")
        .pack(rp.conveying, 8, 100)
        .pack(rp.logistics, 8, 100)
        .unlockRecipe("minecraft:kjs/anvilcraft_pigsplus_block_breaker")
        .requiresAll("logistics")

    event.create("item_soverflow_chuteplitter")
        .name("溢流溜槽")
        .icon("anvilcraft:overflow_chute")
        .pack(rp.conveying, 8, 100)
        .pack(rp.logistics, 8, 100)
        .unlockRecipe([
            "anvilcraft:overflow_chute",
            "anvilcraft_pigsplus:reverse_overflow_chute"
        ])
        .requiresAll("logistics")

    event.create("port_packger")
        .name("进阶物流")
        .icon("create:packager")
        .pack(rp.conveying, 8, 100)
        .pack(rp.logistics, 8, 100)
        .unlockRecipe([
            "create:kjs/create_package_frogport",
            "create:kjs/create_packager",
            "create:crafting/logistics/repackager_from_conversion"
        ])
        .requiresAll("andesite_crate")

    event.create("remote_stock")
        .name("远程仓储")
        .icon("create:stock_link")
        .pack(rp.conveying, 8, 100)
        .pack(rp.logistics, 8, 100)
        .unlockRecipe([
            "create:kjs/create_stock_link",
            "create:kjs/create_stock_ticker"
        ])
        .requiresAll("andesite_crate")

    event.create("fluid")
        .name("流体研究包")
        .icon('anvilcraft_maltose_plus:research_pack[anvilcraft_maltose_plus:research_pack_id="create_feature_engineering:fluid"]')
        .pack(rp.conveying, 32, 100)
        .pack(rp.logistics, 32, 100)
        .unlockRecipe("create_feature_engineering:fluid")
        .requiresAll("logistics")

    event.create("basin_lid")
        .name("工作盆盖板")
        .icon("createdieselgenerators:basin_lid")
        .pack(rp.conveying, 16, 100)
        .pack(rp.logistics, 16, 100)
        .pack(rp.fluid, 16, 100)
        .unlockRecipe("minecraft:kjs/createdieselgenerators_basin_lid")
        .requiresAll("fluid")

    event.create("faucet")
        .name("水龙头")
        .icon("fluidlogistics:faucet")
        .pack(rp.conveying, 16, 100)
        .pack(rp.logistics, 16, 100)
        .pack(rp.fluid, 16, 100)
        .unlockRecipe("fluidlogistics:faucet")
        .requiresAll("fluid")

    event.create("fluid_pump")
        .name("流体泵")
        .icon("fluidlogistics:fluid_pump")
        .pack(rp.conveying, 16, 100)
        .pack(rp.logistics, 16, 100)
        .pack(rp.fluid, 16, 100)
        .unlockRecipe("create:kjs/fluidlogistics_fluid_pump")
        .requiresAll("fluid")

    event.create("copper_schematicannon")
        .name("流体加农炮")
        .icon("fluidlogistics:copper_schematicannon")
        .pack(rp.conveying, 16, 100)
        .pack(rp.logistics, 16, 100)
        .pack(rp.fluid, 16, 100)
        .unlockRecipe([
            "fluidlogistics:empty_fluid_schematic",
            "fluidlogistics:copper_schematicannon"
        ])
        .requiresAll("fluid")

    event.create("copper_basin")
        .name("铜工作盆")
        .icon("fluidlogistics:copper_basin")
        .pack(rp.conveying, 16, 100)
        .pack(rp.logistics, 16, 100)
        .pack(rp.fluid, 16, 100)
        .unlockRecipe("create:kjs/fluidlogistics_copper_basin")
        .requiresAll("fluid")

    event.create("hose_pulley")
        .name("软管滑轮")
        .icon("create:hose_pulley")
        .pack(rp.conveying, 16, 100)
        .pack(rp.logistics, 16, 100)
        .pack(rp.fluid, 16, 100)
        .unlockRecipe("create:kjs/create_hose_pulley")
        .requiresAll("fluid")

    event.create("modern_farming")
        .name("现代化农业")
        .icon("ratatouille:ripen_matter")
        .pack(rp.conveying, 16, 100)
        .pack(rp.logistics, 16, 100)
        .pack(rp.fluid, 16, 100)
        .unlockRecipe([
            "create:kjs/ratatouille_spreader",
            "create:kjs/create_integrated_farming_vacuum_harvester",
            "create:kjs/ratatouille_irrigation_tower",
            "minecraft:kjs/ratatouille_compost_tower",
            "create:kjs/ratatouille_compost_tower"
        ])
        .requiresAll("fluid")

    event.create("sturdy_sheet")
        .name("坚固板")
        .icon("create:sturdy_sheet")
        .pack(rp.conveying, 16, 100)
        .pack(rp.logistics, 16, 100)
        .pack(rp.fluid, 16, 100)
        .unlockRecipe("create:kjs/create_sturdy_sheet")
        .requiresAll("basin_lid")

    event.create("pumpjack")
        .name("抽油机")
        .icon("createdieselgenerators:crude_oil_bucket")
        .pack(rp.conveying, 32, 50)
        .pack(rp.logistics, 32, 50)
        .pack(rp.fluid, 32, 50)
        .unlockRecipe([
            "create:kjs/createdieselgenerators_pumpjack_bearing",
            "create:kjs/createdieselgenerators_pumpjack_crank",
            "create:kjs/createdieselgenerators_pumpjack_head",
            "create:kjs/createdieselgenerators_pumpjack_hole"
        ])
        .requiresAll(
            "sturdy_sheet",
            "fluid_pump"
        )

    event.create("vacuum_chamber")
        .name("压缩机")
        .icon("vintageimprovements:vacuum_chamber")
        .pack(rp.conveying, 16, 100)
        .pack(rp.logistics, 16, 100)
        .pack(rp.fluid, 16, 100)
        .unlockRecipe("create:kjs/create_hose_pulley")
        .requiresAll("fluid")

    event.create("electron_tube")
        .name("电子管")
        .icon("create:electron_tube")
        .pack(rp.conveying, 16, 100)
        .pack(rp.logistics, 16, 100)
        .pack(rp.fluid, 16, 100)
        .unlockRecipe("create:kjs/create_electron_tube")
        .requiresAll("basin_lid")

    event.create("precision_mechanism")
        .name("精密构件")
        .icon("create:precision_mechanism")
        .pack(rp.conveying, 16, 100)
        .pack(rp.logistics, 16, 100)
        .pack(rp.fluid, 16, 100)
        .unlockRecipe("create:kjs/create_precision_mechanism")
        .requiresAll("fluid")

    event.create("smart")
        .name("智能研究包")
        .icon('anvilcraft_maltose_plus:research_pack[anvilcraft_maltose_plus:research_pack_id="create_feature_engineering:smart"]')
        .pack(rp.conveying, 64, 50)
        .pack(rp.logistics, 64, 50)
        .pack(rp.fluid, 64, 50)
        .unlockRecipe("create_feature_engineering:smart")
        .requiresAll([
            "precision_mechanism",
            "electron_tube",
            "simple_process"
        ])

    event.create("brass_funnel_tunnel_chute")
        .name("智能输出")
        .icon("create:brass_funnel")
        .pack(rp.conveying, 64, 50)
        .pack(rp.logistics, 64, 50)
        .pack(rp.fluid, 64, 50)
        .pack(rp.smart, 64, 50)
        .unlockRecipe([
            "minecraft:kjs/create_brass_funnel",
            "minecraft:kjs/create_brass_tunnel",
            "minecraft:kjs/create_smart_chute",
            "minecraft:kjs/anvilcraft_filter"
        ])
        .requiresAll("smart")

    event.create("redstone_conduit_block")
        .name("红石传导块")
        .icon("anvilcraft_pigsplus:redstone_conduit_block")
        .pack(rp.conveying, 64, 50)
        .pack(rp.logistics, 64, 50)
        .pack(rp.fluid, 64, 50)
        .pack(rp.smart, 64, 50)
        .unlockRecipe([
            "minecraft:kjs/anvilcraft_pigsplus_redstone_conduit_block",
            "create:kjs/anvilcraft_redstone_wire"
        ])
        .requiresAll("smart")

    event.create("stockpile_switch_content_observer")
        .name("智能检测")
        .icon("create:stockpile_switch")
        .pack(rp.conveying, 64, 50)
        .pack(rp.logistics, 64, 50)
        .pack(rp.fluid, 64, 50)
        .pack(rp.smart, 64, 50)
        .unlockRecipe([
            "create:kjs/create_stockpile_switch",
            "create:kjs/create_content_observer"
        ])
        .requiresAll("smart")

    event.create("sequenced_machine")
        .name("可编程元件")
        .icon("create_connected:sequenced_pulse_generator")
        .pack(rp.conveying, 64, 50)
        .pack(rp.logistics, 64, 50)
        .pack(rp.fluid, 64, 50)
        .pack(rp.smart, 64, 50)
        .unlockRecipe([
            "create:kjs/create_connected_sequenced_pulse_generator",
            "create:kjs/create_sequenced_gearshift"
        ])
        .requiresAll("smart")

    event.create("requester_gauge")
        .name("发送请求")
        .icon("create:factory_gauge")
        .pack(rp.conveying, 64, 50)
        .pack(rp.logistics, 64, 50)
        .pack(rp.fluid, 64, 50)
        .pack(rp.smart, 64, 50)
        .unlockRecipe([
            "create:kjs/create_factory_gauge",
            "create:kjs/create_redstone_requester"
        ])
        .requiresAll("smart")

    event.create("controller")
        .name("变速、变向")
        .icon("create:rotation_speed_controller")
        .pack(rp.conveying, 64, 50)
        .pack(rp.logistics, 64, 50)
        .pack(rp.fluid, 64, 50)
        .pack(rp.smart, 64, 50)
        .unlockRecipe([
            "minecraft:kjs/create_rotation_speed_controller",
            "create_connected:crafting/kinetics/brass_gearbox"
        ])
        .requiresAll("smart")

    event.create("mechanical_arm_gun")
        .name("动力双雄")
        .icon("create:mechanical_arm")
        .pack(rp.conveying, 64, 50)
        .pack(rp.logistics, 64, 50)
        .pack(rp.fluid, 64, 50)
        .pack(rp.smart, 64, 50)
        .unlockRecipe([
            "create:kjs/create_mechanical_arm",
            "create:kjs/fluidlogistics_mechanical_fluid_gun"
        ])
        .requiresAll("smart")

    event.create("multi_fluid_tank")
        .name("多流体储罐")
        .icon("fluidlogistics:multi_fluid_tank")
        .pack(rp.conveying, 64, 50)
        .pack(rp.logistics, 64, 50)
        .pack(rp.fluid, 64, 50)
        .pack(rp.smart, 64, 50)
        .unlockRecipe([
            "fluidlogistics:multi_fluid_tank",
            "fluidlogistics:horizontal_multi_fluid_tank",
            "create:kjs/fluidlogistics_multi_fluid_tank"
        ])
        .requiresAll("smart")

    event.create("smart_fluid_pipe")
        .name("智能流体管道")
        .icon("create:smart_fluid_pipe")
        .pack(rp.conveying, 64, 50)
        .pack(rp.logistics, 64, 50)
        .pack(rp.fluid, 64, 50)
        .pack(rp.smart, 64, 50)
        .unlockRecipe("create:kjs/create_smart_fluid_pipe")
        .requiresAll("smart")

    event.create("effective_fluid_transporter")
        .name("高效流体传输")
        .icon("fluidlogistics:smart_hopper")
        .pack(rp.conveying, 64, 50)
        .pack(rp.logistics, 64, 50)
        .pack(rp.fluid, 64, 50)
        .pack(rp.smart, 64, 50)
        .unlockRecipe([
            "create:kjs/fluidlogistics_smart_hopper",
            "create:kjs/fluidlogistics_fluid_transporter"
        ])
        .requiresAll("smart")

    event.create("smart_faucet")
        .name("智能龙头")
        .icon("fluidlogistics:smart_faucet")
        .pack(rp.conveying, 64, 50)
        .pack(rp.logistics, 64, 50)
        .pack(rp.fluid, 64, 50)
        .pack(rp.smart, 64, 50)
        .unlockRecipe("create:kjs/fluidlogistics_smart_faucet")
        .requiresAll([
            "smart",
            "faucet"
        ])

    event.create("mechanical_crafter")
        .name("动力合成器")
        .icon("create:mechanical_crafter")
        .pack(rp.conveying, 64, 50)
        .pack(rp.logistics, 64, 50)
        .pack(rp.fluid, 64, 50)
        .pack(rp.smart, 64, 50)
        .unlockRecipe("create_feature_engineering:smart")
        .requiresAll("smart")

    event.create("crushing_wheel")
        .name("粉碎轮")
        .icon("create:crushing_wheel")
        .pack(rp.conveying, 64, 50)
        .pack(rp.logistics, 64, 50)
        .pack(rp.fluid, 64, 50)
        .pack(rp.smart, 64, 50)
        .unlockRecipe("create:kjs/create_crushing_wheel")
        .requiresAll("mechanical_crafter")

    event.create("package")
        .name("包裹研究包")
        .icon('anvilcraft_maltose_plus:research_pack[anvilcraft_maltose_plus:research_pack_id="create_feature_engineering:package"]')
        .pack(rp.conveying, 128, 20)
        .pack(rp.logistics, 128, 20)
        .pack(rp.fluid, 128, 20)
        .pack(rp.smart, 128, 20)
        .unlockRecipe("create_feature_engineering:package")
        .requiresAll("smart")

    event.create("large_cardboard_box")
        .name("大型纸箱")
        .icon("create_biotech:large_cardboard_box")
        .pack(rp.conveying, 128, 20)
        .pack(rp.logistics, 128, 20)
        .pack(rp.fluid, 128, 20)
        .pack(rp.smart, 128, 20)
        .pack(rp.package, 128, 20)
        .unlockRecipe("create_biotech:cutting/large_cardboard_box")
        .requiresAll("package")

    event.create("package_accelerator")
        .name("包裹加速器")
        .icon("createadditionallogistics:package_accelerator")
        .pack(rp.conveying, 128, 20)
        .pack(rp.logistics, 128, 20)
        .pack(rp.fluid, 128, 20)
        .pack(rp.smart, 128, 20)
        .pack(rp.package, 128, 20)
        .unlockRecipe("create:kjs/createadditionallogistics_package_accelerator")
        .requiresAll("package")

    event.create("package_editor")
        .name("包裹编辑器")
        .icon("createadditionallogistics:package_editor")
        .pack(rp.conveying, 128, 20)
        .pack(rp.logistics, 128, 20)
        .pack(rp.fluid, 128, 20)
        .pack(rp.smart, 128, 20)
        .pack(rp.package, 128, 20)
        .unlockRecipe("create:kjs/createadditionallogistics_package_editor")
        .requiresAll("package")

    event.create("copper_frogport")
        .name("覆铜货物蛙港")
        .icon("fluidlogistics:copper_frogport")
        .pack(rp.conveying, 128, 20)
        .pack(rp.logistics, 128, 20)
        .pack(rp.fluid, 128, 20)
        .pack(rp.smart, 128, 20)
        .pack(rp.package, 128, 20)
        .unlockRecipe("create:kjs/fluidlogistics_copper_frogport")
        .requiresAll("package")

    event.create("inventory_access_port_bridge")
        .name("拓展与桥接")
        .icon("create_connected:inventory_access_port")
        .pack(rp.conveying, 128, 20)
        .pack(rp.logistics, 128, 20)
        .pack(rp.fluid, 128, 20)
        .pack(rp.smart, 128, 20)
        .pack(rp.package, 128, 20)
        .unlockRecipe([
            "create:kjs/create_connected_inventory_access_port",
            "create_connected:crafting/kinetics/inventory_bridge"
        ])
        .requiresAll("package")

    event.create("fluid_logistics")
        .name("流体包裹")
        .icon("fluidlogistics:fluid_factory_gauge")
        .pack(rp.conveying, 128, 20)
        .pack(rp.logistics, 128, 20)
        .pack(rp.fluid, 128, 20)
        .pack(rp.smart, 128, 20)
        .pack(rp.package, 128, 20)
        .unlockRecipe([
            "create:kjs/fluidlogistics_fluid_packager",
            "fluidlogistics:fluid_repackager",
            "create:kjs/fluidlogistics_fluid_factory_gauge"
        ])
        .requiresAll("package")

    event.create("chemical")
        .name("化工研究包")
        .icon('anvilcraft_maltose_plus:research_pack[anvilcraft_maltose_plus:research_pack_id="create_feature_engineering:chemical"]')
        .pack(rp.conveying, 512, 20)
        .pack(rp.logistics, 512, 20)
        .pack(rp.fluid, 512, 20)
        .pack(rp.smart, 512, 20)
        .unlockRecipe("vintageimprovements:kjs/anvilcraft_maltose_plus_research_pack")
        .requiresAll([
            "smart",
            "pumpjack",
            "vacuum_chamber"
        ])

    event.create("magnetoelectric_core")
        .name("磁电核心")
        .icon("anvilcraft:magnetoelectric_core")
        .pack(rp.conveying, 256, 20)
        .pack(rp.logistics, 256, 20)
        .pack(rp.fluid, 256, 20)
        .pack(rp.smart, 256, 20)
        .pack(rp.chemical, 256, 20)
        .unlockRecipe("create_feature_engineering:magnetoelectric_core")
        .requiresAll("chemical")

    event.create("circuit_board")
        .name("电路板")
        .icon("anvilcraft:circuit_board")
        .pack(rp.conveying, 256, 20)
        .pack(rp.logistics, 256, 20)
        .pack(rp.fluid, 256, 20)
        .pack(rp.smart, 256, 20)
        .pack(rp.chemical, 256, 20)
        .unlockRecipe([
            "create:kjs/anvilcraft_circuit_board",
            "create:kjs/anvilcraft_circuit_board_2"
        ])
        .requiresAll("chemical")

    event.create("piezoelectric_crystal")
        .name("压电晶体")
        .icon("anvilcraft:piezoelectric_crystal")
        .pack(rp.conveying, 256, 20)
        .pack(rp.logistics, 256, 20)
        .pack(rp.fluid, 256, 20)
        .pack(rp.smart, 256, 20)
        .pack(rp.chemical, 256, 20)
        .unlockRecipe([
            "anvilcraft:piezoelectric_crystal",
            "anvilcraft:piezoelectric_crystal_amethyst"
        ])
        .requiresAll("chemical")

    event.create("transmission_pole")
        .name("输电杆")
        .icon("anvilcraft:transmission_pole")
        .pack(rp.conveying, 256, 20)
        .pack(rp.logistics, 256, 20)
        .pack(rp.fluid, 256, 20)
        .pack(rp.smart, 256, 20)
        .pack(rp.chemical, 256, 20)
        .unlockRecipe("anvilcraft:transmission_pole")
        .requiresAll("chemical")

    event.create("load_monitor")
        .name("负载监视器")
        .icon("anvilcraft:load_monitor")
        .pack(rp.conveying, 256, 20)
        .pack(rp.logistics, 256, 20)
        .pack(rp.fluid, 256, 20)
        .pack(rp.smart, 256, 20)
        .pack(rp.chemical, 256, 20)
        .unlockRecipe("anvilcraft:load_monitor")
        .requiresAll("magnetoelectric_core")

    event.create("induction_light")
        .name("电感灯")
        .icon("anvilcraft:induction_light")
        .pack(rp.conveying, 256, 20)
        .pack(rp.logistics, 256, 20)
        .pack(rp.fluid, 256, 20)
        .pack(rp.smart, 256, 20)
        .pack(rp.chemical, 256, 20)
        .unlockRecipe("anvilcraft:induction_light")
        .requiresAll("magnetoelectric_core")

    event.create("charge_collector")
        .name("集电器")
        .icon("anvilcraft:charge_collector")
        .pack(rp.conveying, 256, 20)
        .pack(rp.logistics, 256, 20)
        .pack(rp.fluid, 256, 20)
        .pack(rp.smart, 256, 20)
        .pack(rp.chemical, 256, 20)
        .unlockRecipe("anvilcraft:charge_collector")
        .requiresAll("magnetoelectric_core")

    event.create("heater")
        .name("电加热器")
        .icon("anvilcraft:heater")
        .pack(rp.conveying, 256, 20)
        .pack(rp.logistics, 256, 20)
        .pack(rp.fluid, 256, 20)
        .pack(rp.smart, 256, 20)
        .pack(rp.chemical, 256, 20)
        .unlockRecipe("anvilcraft:heater")
        .requiresAll("magnetoelectric_core")

    event.create("diesel_engine")
        .name("柴油引擎")
        .icon("createdieselgenerators:diesel_engine")
        .pack(rp.conveying, 256, 20)
        .pack(rp.logistics, 256, 20)
        .pack(rp.fluid, 256, 20)
        .pack(rp.smart, 256, 20)
        .pack(rp.chemical, 256, 20)
        .unlockRecipe("create:kjs/createdieselgenerators_diesel_engine")
        .requiresAll("chemical")

    event.create("lead_acid_battery")
        .name("铅酸蓄电池")
        .icon("anvilcraftextrapower:lead_acid_battery")
        .pack(rp.conveying, 256, 20)
        .pack(rp.logistics, 256, 20)
        .pack(rp.fluid, 256, 20)
        .pack(rp.smart, 256, 20)
        .pack(rp.chemical, 256, 20)
        .unlockRecipe("create:kjs/anvilcraftextrapower_lead_acid_battery_empty")
        .requiresAll("chemical")

    event.create("template_panel")
        .name("智能工厂")
        .icon("createimp:template_panel")
        .pack(rp.conveying, 256, 20)
        .pack(rp.logistics, 256, 20)
        .pack(rp.fluid, 256, 20)
        .pack(rp.smart, 256, 20)
        .pack(rp.chemical, 256, 20)
        .unlockRecipe([
            "create:kjs/createimp_template_panel",
            "create:kjs/createimp_work_warehouse",
            "create:kjs/createimp_process_manager"
        ])
        .requiresAll("chemical")

    event.create("electromagnet")
        .name("电磁铁")
        .icon("anvilcraftextrapower:electromagnet")
        .pack(rp.conveying, 256, 20)
        .pack(rp.logistics, 256, 20)
        .pack(rp.fluid, 256, 20)
        .pack(rp.smart, 256, 20)
        .pack(rp.chemical, 256, 20)
        .unlockRecipe("anvilcraftextrapower:electromagnet")
        .requiresAll("magnetoelectric_core")

    event.create("charger")
        .name("充放电")
        .icon("anvilcraft:charger")
        .pack(rp.conveying, 256, 20)
        .pack(rp.logistics, 256, 20)
        .pack(rp.fluid, 256, 20)
        .pack(rp.smart, 256, 20)
        .pack(rp.chemical, 256, 20)
        .unlockRecipe([
            "anvilcraft:discharger",
            "anvilcraft:charger"
        ])
        .requiresAll("magnetoelectric_core")

    event.create("trading_station")
        .name("交易站")
        .icon("anvilcraft:trading_station")
        .pack(rp.conveying, 256, 20)
        .pack(rp.logistics, 256, 20)
        .pack(rp.fluid, 256, 20)
        .pack(rp.smart, 256, 20)
        .pack(rp.chemical, 256, 20)
        .unlockRecipe("create:kjs/anvilcraft_trading_station")
        .requiresAll("circuit_board")

    event.create("batch_mechanical_crafter_repackager")
        .name("批量合成")
        .icon("createimp:batch_mechanical_crafter")
        .pack(rp.conveying, 256, 20)
        .pack(rp.logistics, 256, 20)
        .pack(rp.fluid, 256, 20)
        .pack(rp.smart, 256, 20)
        .pack(rp.chemical, 256, 20)
        .unlockRecipe([
            "create_feature_engineering:batch_mechanical_crafter",
            "create_feature_engineering:batch_repackager_from_packager",
            "create_feature_engineering:batch_repackager_from_repackager"
        ])
        .requiresAll("circuit_board")

    event.create("better_fluid_logistics")
        .name("更好的流体物流")
        .icon("anvilcraft:pipe")
        .pack(rp.conveying, 256, 20)
        .pack(rp.logistics, 256, 20)
        .pack(rp.fluid, 256, 20)
        .pack(rp.smart, 256, 20)
        .pack(rp.chemical, 256, 20)
        .unlockRecipe([
            "create:kjs/anvilcraft_control_valve",
            "create:kjs/anvilcraft_pump",
            "anvilcraft:drain",
            "anvilcraft:check_valve",
            "create:kjs/anvilcraft_pipe"
        ])
        .requiresAll([
            "magnetoelectric_core",
            "smart_fluid_pipe",
            "fluid_pump",
            "circuit_board"
        ])
})