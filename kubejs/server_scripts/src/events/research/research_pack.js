ResearchdEvents.registerResearchPacks(event => {
    let research_packs = [
        ["conveying", "#81868A"],
        ["logistics", "#3C3F40"],
        ["smart", "#E8B74D"],
        ["fluid", "#bf5935"],
        ["chemical", "#94C2E6"],
        ["electrical", "#3077D4"],
        ["package", "#6B4F30"],
    ]

    research_packs.forEach(pack => {
        let color = hexToRgb(pack[1])
        event.create(`${global.ModPackId}:${pack[0]}`)
            .color(color[0], color[1], color[2])
    })
})

ResearchdEvents.registerResearches(event => {
    let rp = {
        conveying: "conveying",
        logistics: "logistics",
        smart: "smart",
        fluid: "fluid",
        chemical: "chemical",
        electrical: "electrical",
        package: "package"
    }

    /**
     * @param {string} id
     * @param {number} count
     */
    function consumeItem(id, count) {
        return ResearchMethodHelper.consumeItem(id, count)
    }

    /**
     * @param {*[][]} items
     */
    function consumeItems(items) {
        let result = []
        items.forEach(item => {
            result.push(consumeItem(item[0], item[1]))
        })
        return result
    }

    /**
     * @param {string} id 
     * @param {number} count 
     * @param {number} duration 单位：tick
     */
    function consumePack(id, count, duration) {
        return ResearchMethodHelper.consumePack(`${global.ModPackId}:${id}`, count, duration)
    }

    /**
     * @param {*[][]} packs
     */
    function consumePacks(packs) {
        let result = []
        packs.forEach(pack => {
            result.push(consumePack(pack[0], pack[1], pack[2]))
        })
        return ResearchMethodHelper.and(result)
    }

    /**
     * @param {string} recipe 
     * @returns 
     */
    function unlockRecipe(recipe) {
        return ResearchEffectHelper.unlockRecipe(recipe)
    }

    /**
     * @param {string[]} recipes
     * @returns 
     */
    function unlockRecipes(recipes) {
        return ResearchEffectHelper.unlockRecipes(recipes)
    }

    event.create("conveying")
        .translatableName("传动研究包")
        .translatableDescription("千里之行，始于足下")
        .iconStacks('researchd:research_pack[researchd:research_pack="create_feature_engineering:conveying"]')
        .method(consumeItem("create:andesite_alloy", 16))
        .effect(unlockRecipe("create_feature_engineering:conveying"))

    event.create("harvester_plough")
        .translatableName("开垦与收割")
        .translatableDescription("解锁动力犁和动力收割机")
        .icon("create:mechanical_harvester")
        .method(consumePack(rp.conveying, 8, 100))
        .effect(unlockRecipes([
            "minecraft:kjs/create_mechanical_harvester",
            "minecraft:kjs/create_mechanical_plough"
        ]))
        .parent("conveying")

    event.create("simple_process")
        .translatableName("简单加工")
        .translatableDescription("解锁卷簧机、轧机和动力砂轮")
        .icon("vintageimprovements:spring_coiling_machine")
        .method(consumePack(rp.conveying, 8, 100))
        .effect(unlockRecipes(["create:kjs/vintageimprovements_belt_grinder", "create:kjs/vintageimprovements_spring_coiling_machine", "create:kjs/createaddition_rolling_mill"]))
        .parent("conveying")

    event.create("jet_pack")
        .translatableName("喷气背包")
        .translatableDescription("芜湖起飞")
        .icon("create_jetpack:jetpack")
        .method(consumePack(rp.conveying, 8, 100))
        .effect(unlockRecipe("minecraft:kjs/create_jetpack_jetpack"))
        .parent("conveying")

    event.create("starbuncle_wheel")
        .translatableName("星宝石兽跑轮")
        .translatableDescription("奴役星宝石兽是可耻的！")
        .icon("ars_creo:starbuncle_wheel")
        .method(consumePack(rp.conveying, 8, 100))
        .effect(unlockRecipe("ars_creo:starbuncle_wheel"))
        .parent("conveying")

    event.create("butter_cat_engine")
        .translatableName("黄油猫引擎")
        .translatableDescription("一个古老的悖论")
        .icon("create_biotech:butter_cat_engine")
        .method(consumePack(rp.conveying, 8, 100))
        .effect(unlockRecipe("create:kjs/create_biotech_butter_cat_engine"))
        .parent("conveying")

    event.create("power_belt_connector")
        .translatableName("动力传送带")
        .translatableDescription("生物动力")
        .icon("create_biotech:power_belt_connector")
        .method(consumePack(rp.conveying, 8, 100))
        .effect(unlockRecipes([
            "create_biotech:item_application/power_belt",
            "create_biotech:item_application/power_belt_using_deployer"
        ]))
        .parent("conveying")

    event.create("logistics")
        .translatableName("物流研究包")
        .translatableDescription("用于研究物流系统")
        .iconStacks('researchd:research_pack[researchd:research_pack="create_feature_engineering:logistics"]')
        .method(consumePack(rp.conveying, 16, 100))
        .effect(unlockRecipe("create_feature_engineering:logistics"))
        .parent("conveying")

    event.create("gantry_carriage")
        .translatableName("起重机")
        .translatableDescription("解锁起重机")
        .icon("create:gantry_carriage")
        .method(consumePacks([
            [rp.conveying, 8, 100],
            [rp.logistics, 8, 100]
        ]))
        .effect(unlockRecipes(["create:crafting/kinetics/gantry_carriage", "create:crafting/kinetics/gantry_shaft"]))
        .parent("logistics")

    event.create("andesite_crate")
        .translatableName("安山板条箱")
        .translatableDescription("可调节容量的容器")
        .icon("create_fantasizing:andesite_crate")
        .method(consumePacks([
            [rp.conveying, 8, 100],
            [rp.logistics, 8, 100]
        ]))
        .effect(unlockRecipes([
            "create_fantasizing:andesite_crate",
            "create_fantasizing:andesite_crate_alternative",
            "create:kjs/create_fantasizing_andesite_crate"
        ]))
        .parent("logistics")

    event.create("cart_assembler")
        .translatableName("矿车装配站")
        .translatableDescription("动态结构的起点")
        .icon("create:cart_assembler")
        .method(consumePacks([
            [rp.conveying, 8, 100],
            [rp.logistics, 8, 100]
        ]))
        .effect(unlockRecipe("create:crafting/kinetics/cart_assembler"))
        .parent("logistics")

    event.create("block_breaker")
        .translatableName("方块破坏器")
        .translatableDescription("解锁方块破坏器的配方")
        .icon("anvilcraft_pigsplus:block_breaker")
        .method(consumePacks([
            [rp.conveying, 8, 100],
            [rp.logistics, 8, 100]
        ]))
        .effect(unlockRecipe("minecraft:kjs/anvilcraft_pigsplus_block_breaker"))
        .parent("logistics")

    event.create("item_splitter")
        .translatableName("物品分配器")
        .translatableDescription("丐版黄铜隧道")
        .icon("anvilcraft:item_splitter")
        .method(consumePacks([
            [rp.conveying, 8, 100],
            [rp.logistics, 8, 100]
        ]))
        .effect(unlockRecipe("anvilcraft:item_splitter"))
        .parent("logistics")

    event.create("item_soverflow_chuteplitter")
        .translatableName("溢流溜槽")
        .translatableDescription("解锁溢流溜槽的配方")
        .icon("anvilcraft:overflow_chute")
        .method(consumePacks([
            [rp.conveying, 8, 100],
            [rp.logistics, 8, 100]
        ]))
        .effect(unlockRecipes([
            "anvilcraft:overflow_chute",
            "anvilcraft_pigsplus:reverse_overflow_chute"
        ]))
        .parent("logistics")

    event.create("port_packger")
        .translatableName("进阶物流")
        .translatableDescription("解锁物流蛙港、打包机和理包机的配方")
        .icon("create:packager")
        .method(consumePacks([
            [rp.conveying, 8, 100],
            [rp.logistics, 8, 100]
        ]))
        .effect(unlockRecipes([
            "create:kjs/create_package_frogport",
            "create:kjs/create_packager",
            "create:crafting/logistics/repackager_from_conversion"
        ]))
        .parent("andesite_crate")

    event.create("remote_stock")
        .translatableName("远程仓储")
        .translatableDescription("解锁仓储链接站和仓储发报机的配方")
        .icon("create:stock_link")
        .method(consumePacks([
            [rp.conveying, 8, 100],
            [rp.logistics, 8, 100]
        ]))
        .effect(unlockRecipes([
            "create:kjs/create_stock_link",
            "create:kjs/create_stock_ticker"
        ]))
        .parent("andesite_crate")

    event.create("fluid")
        .translatableName("流体研究包")
        .translatableDescription("解锁流体研究包")
        .iconStacks('researchd:research_pack[researchd:research_pack="create_feature_engineering:fluid"]')
        .method(consumePacks([
            [rp.conveying, 32, 100],
            [rp.logistics, 32, 100]
        ]))
        .effect(unlockRecipe("create_feature_engineering:fluid"))
        .parent("logistics")

    event.create("basin_lid")
        .translatableName("工作盆盖板")
        .translatableDescription("解锁工作盆盖板")
        .icon("createdieselgenerators:basin_lid")
        .method(consumePacks([
            [rp.conveying, 16, 100],
            [rp.logistics, 16, 100],
            [rp.fluid, 16, 100]
        ]))
        .effect(unlockRecipe("kubejs:kjs/createdieselgenerators_basin_lid"))
        .parent("fluid")

    event.create("faucet")
        .translatableName("水龙头")
        .translatableDescription("解锁水龙头")
        .icon("fluidlogistics:faucet")
        .method(consumePacks([
            [rp.conveying, 16, 100],
            [rp.logistics, 16, 100],
            [rp.fluid, 16, 100]
        ]))
        .effect(unlockRecipe("fluidlogistics:faucet"))
        .parent("fluid")

    event.create("fluid_pump")
        .translatableName("流体泵")
        .translatableDescription("更高效的流体传输方式")
        .icon("fluidlogistics:fluid_pump")
        .method(consumePacks([
            [rp.conveying, 16, 100],
            [rp.logistics, 16, 100],
            [rp.fluid, 16, 100]
        ]))
        .effect(unlockRecipe("create:kjs/fluidlogistics_fluid_pump"))
        .parent("fluid")

    event.create("copper_schematicannon")
        .translatableName("流体加农炮")
        .translatableDescription("打印流体")
        .icon("fluidlogistics:copper_schematicannon")
        .method(consumePacks([
            [rp.conveying, 16, 100],
            [rp.logistics, 16, 100],
            [rp.fluid, 16, 100]
        ]))
        .effect(unlockRecipes([
            "fluidlogistics:empty_fluid_schematic",
            "fluidlogistics:copper_schematicannon"
        ]))
        .parent("fluid")

    event.create("copper_basin")
        .translatableName("铜工作盆")
        .translatableDescription("10倍容量！")
        .icon("fluidlogistics:copper_basin")
        .method(consumePacks([
            [rp.conveying, 16, 100],
            [rp.logistics, 16, 100],
            [rp.fluid, 16, 100]
        ]))
        .effect(unlockRecipe("create:kjs/fluidlogistics_copper_basin"))
        .parent("fluid")

    event.create("hose_pulley")
        .translatableName("软管滑轮")
        .translatableDescription("初期的无限流体")
        .icon("create:hose_pulley")
        .method(consumePacks([
            [rp.conveying, 16, 100],
            [rp.logistics, 16, 100],
            [rp.fluid, 16, 100]
        ]))
        .effect(unlockRecipe("create:kjs/create_hose_pulley"))
        .parent("fluid")

    event.create("modern_farming")
        .translatableName("现代化农业")
        .translatableDescription("更加现代化的种植方式")
        .icon("ratatouille:ripen_matter")
        .method(consumePacks([
            [rp.conveying, 16, 100],
            [rp.logistics, 16, 100],
            [rp.fluid, 16, 100]
        ]))
        .effect(unlockRecipes([
            "create:kjs/ratatouille_spreader",
            "create:kjs/create_integrated_farming_vacuum_harvester",
            "create:kjs/ratatouille_irrigation_tower",
            "minecraft:kjs/ratatouille_compost_tower",
            "create:kjs/ratatouille_compost_tower"
        ]))
        .parent("fluid")

    event.create("sturdy_sheet")
        .translatableName("坚固板")
        .literalDescription("坚固而可靠的材料")
        .icon("create:sturdy_sheet")
        .method(consumePacks([
            [rp.conveying, 16, 100],
            [rp.logistics, 16, 100],
            [rp.fluid, 16, 100]
        ]))
        .effect(unlockRecipe("create:kjs/create_sturdy_sheet"))
        .parent("basin_lid")

    event.create("pumpjack")
        .translatableName("抽油机")
        .literalDescription("石油化工的起点")
        .icon("createdieselgenerators:crude_oil_bucket")
        .method(consumePacks([
            [rp.conveying, 32, 50],
            [rp.logistics, 32, 50],
            [rp.fluid, 32, 50]
        ]))
        .effect(unlockRecipes([
            "create:kjs/createdieselgenerators_pumpjack_bearing",
            "create:kjs/createdieselgenerators_pumpjack_crank",
            "create:kjs/createdieselgenerators_pumpjack_head",
            "create:kjs/createdieselgenerators_pumpjack_hole"
        ]))
        .parents([
            "sturdy_sheet",
            "fluid_pump"
        ])

    event.create("vacuum_chamber")
        .translatableName("压缩机")
        .literalDescription("化学工业的起点")
        .icon("vintageimprovements:vacuum_chamber")
        .method(consumePacks([
            [rp.conveying, 16, 100],
            [rp.logistics, 16, 100],
            [rp.fluid, 16, 100]
        ]))
        .effect(unlockRecipe("create:kjs/create_hose_pulley"))
        .parent("fluid")

    event.create("electron_tube")
        .translatableName("电子管")
        .literalDescription("智能处理的基石")
        .icon("create:electron_tube")
        .method(consumePacks([
            [rp.conveying, 16, 100],
            [rp.logistics, 16, 100],
            [rp.fluid, 16, 100]
        ]))
        .effect(unlockRecipe("create:kjs/create_electron_tube"))
        .parent("basin_lid")

    event.create("precision_mechanism")
        .translatableName("精密构件")
        .literalDescription("更小、更精密")
        .icon("create:precision_mechanism")
        .method(consumePacks([
            [rp.conveying, 16, 100],
            [rp.logistics, 16, 100],
            [rp.fluid, 16, 100]
        ]))
        .effect(unlockRecipe("create:kjs/create_precision_mechanism"))
        .parent("fluid")

    event.create("smart")
        .translatableName("智能研究包")
        .literalDescription("黄铜时代")
        .iconStacks('researchd:research_pack[researchd:research_pack="create_feature_engineering:smart"]')
        .method(consumePacks([
            [rp.conveying, 64, 50],
            [rp.logistics, 64, 50],
            [rp.fluid, 64, 50]
        ]))
        .effect(unlockRecipe("create_feature_engineering:smart"))
        .parents([
            "precision_mechanism",
            "electron_tube",
            "simple_process"
        ])

    event.create("brass_funnel_tunnel_chute")
        .translatableName("智能输出")
        .literalDescription("解锁黄铜隧道、黄铜漏斗、智能溜槽与过滤器")
        .icon("create:brass_funnel")
        .method(consumePacks([
            [rp.conveying, 64, 50],
            [rp.logistics, 64, 50],
            [rp.fluid, 64, 50],
            [rp.smart, 64, 50]
        ]))
        .effect(unlockRecipes([
            "minecraft:kjs/create_brass_funnel",
            "minecraft:kjs/create_brass_tunnel",
            "minecraft:kjs/create_smart_chute",
            "minecraft:kjs/anvilcraft_filter"
        ]))
        .parent("smart")

    event.create("redstone_conduit_block")
        .translatableName("红石传导块")
        .literalDescription("竖直传输，无需支撑")
        .icon("anvilcraft_pigsplus:redstone_conduit_block")
        .method(consumePacks([
            [rp.conveying, 64, 50],
            [rp.logistics, 64, 50],
            [rp.fluid, 64, 50],
            [rp.smart, 64, 50]
        ]))
        .effect(unlockRecipes([
            "minecraft:kjs/anvilcraft_pigsplus_redstone_conduit_block",
            "create:kjs/anvilcraft_redstone_wire"
        ]))
        .parent("smart")

    event.create("stockpile_switch_content_observer")
        .translatableName("智能检测")
        .literalDescription("上至方块，中至流体，下至物品")
        .icon("create:stockpile_switch")
        .method(consumePacks([
            [rp.conveying, 64, 50],
            [rp.logistics, 64, 50],
            [rp.fluid, 64, 50],
            [rp.smart, 64, 50]
        ]))
        .effect(unlockRecipes([
            "create:kjs/create_stockpile_switch",
            "create:kjs/create_content_observer"
        ]))
        .parent("smart")

    event.create("sequenced_machine")
        .translatableName("可编程元件")
        .literalDescription("精确控制")
        .icon("create_connected:sequenced_pulse_generator")
        .method(consumePacks([
            [rp.conveying, 64, 50],
            [rp.logistics, 64, 50],
            [rp.fluid, 64, 50],
            [rp.smart, 64, 50]
        ]))
        .effect(unlockRecipes([
            "create:kjs/create_connected_sequenced_pulse_generator",
            "create:kjs/create_sequenced_gearshift"
        ]))
        .parent("smart")

    event.create("requester_gauge")
        .translatableName("发送请求")
        .literalDescription("解锁工厂仪表和红石请求器")
        .icon("create:factory_gauge")
        .method(consumePacks([
            [rp.conveying, 64, 50],
            [rp.logistics, 64, 50],
            [rp.fluid, 64, 50],
            [rp.smart, 64, 50]
        ]))
        .effect(unlockRecipes([
            "create:kjs/create_factory_gauge",
            "create:kjs/create_redstone_requester"
        ]))
        .parent("smart")

    event.create("controller")
        .translatableName("变速、变向")
        .literalDescription("优雅的解决方案")
        .icon("create:rotation_speed_controller")
        .method(consumePacks([
            [rp.conveying, 64, 50],
            [rp.logistics, 64, 50],
            [rp.fluid, 64, 50],
            [rp.smart, 64, 50]
        ]))
        .effect(unlockRecipes([
            "minecraft:kjs/create_rotation_speed_controller",
            "create_connected:crafting/kinetics/brass_gearbox"
        ]))
        .parent("smart")

    event.create("mechanical_arm_gun")
        .translatableName("动力双雄")
        .literalDescription("只需简单配置，即可高效自动化")
        .icon("create:mechanical_arm")
        .method(consumePacks([
            [rp.conveying, 64, 50],
            [rp.logistics, 64, 50],
            [rp.fluid, 64, 50],
            [rp.smart, 64, 50]
        ]))
        .effect(unlockRecipes([
            "create:kjs/create_mechanical_arm",
            "create:kjs/fluidlogistics_mechanical_fluid_gun"
        ]))
        .parent("smart")

    event.create("multi_fluid_tank")
        .translatableName("多流体储罐")
        .literalDescription("种类多，容量大")
        .icon("fluidlogistics:multi_fluid_tank")
        .method(consumePacks([
            [rp.conveying, 64, 50],
            [rp.logistics, 64, 50],
            [rp.fluid, 64, 50],
            [rp.smart, 64, 50]
        ]))
        .effect(unlockRecipes([
            "fluidlogistics:multi_fluid_tank",
            "fluidlogistics:horizontal_multi_fluid_tank",
            "create:kjs/fluidlogistics_multi_fluid_tank"
        ]))
        .parent("smart")

    event.create("smart_fluid_pipe")
        .translatableName("智能流体管道")
        .literalDescription("其实不是很智能")
        .icon("create:smart_fluid_pipe")
        .method(consumePacks([
            [rp.conveying, 64, 50],
            [rp.logistics, 64, 50],
            [rp.fluid, 64, 50],
            [rp.smart, 64, 50]
        ]))
        .effect(unlockRecipe("create:kjs/create_smart_fluid_pipe"))
        .parent("smart")

    event.create("effective_fluid_transporter")
        .translatableName("高效流体传输")
        .literalDescription("多功能、简单方便")
        .icon("fluidlogistics:smart_hopper")
        .method(consumePacks([
            [rp.conveying, 64, 50],
            [rp.logistics, 64, 50],
            [rp.fluid, 64, 50],
            [rp.smart, 64, 50]
        ]))
        .effect(unlockRecipes([
            "create:kjs/fluidlogistics_smart_hopper",
            "create:kjs/fluidlogistics_fluid_transporter"
        ]))
        .parent("smart")

    event.create("smart_faucet")
        .translatableName("智能龙头")
        .literalDescription("更智能的...水龙头？")
        .icon("fluidlogistics:smart_faucet")
        .method(consumePacks([
            [rp.conveying, 64, 50],
            [rp.logistics, 64, 50],
            [rp.fluid, 64, 50],
            [rp.smart, 64, 50]
        ]))
        .effect(unlockRecipe("create:kjs/fluidlogistics_smart_faucet"))
        .parents([
            "smart",
            "faucet"
        ])

    event.create("mechanical_crafter")
        .translatableName("动力合成器")
        .literalDescription("慢工出细活")
        .icon("create:mechanical_crafter")
        .method(consumePacks([
            [rp.conveying, 64, 50],
            [rp.logistics, 64, 50],
            [rp.fluid, 64, 50],
            [rp.smart, 64, 50]
        ]))
        .effect(unlockRecipe("create_feature_engineering:smart"))
        .parent("smart")

    event.create("crushing_wheel")
        .translatableName("粉碎轮")
        .literalDescription("一对大家伙")
        .icon("create:crushing_wheel")
        .method(consumePacks([
            [rp.conveying, 64, 50],
            [rp.logistics, 64, 50],
            [rp.fluid, 64, 50],
            [rp.smart, 64, 50]
        ]))
        .effect(unlockRecipe("create:kjs/create_crushing_wheel"))
        .parent("mechanical_crafter")

    event.create("package")
        .translatableName("包裹研究包")
        .literalDescription("包裹物流")
        .iconStacks('researchd:research_pack[researchd:research_pack="create_feature_engineering:package"]')
        .method(consumePacks([
            [rp.conveying, 128, 20],
            [rp.logistics, 128, 20],
            [rp.fluid, 128, 20],
            [rp.smart, 128, 20]
        ]))
        .effect(unlockRecipe("create_feature_engineering:package"))
        .parent("smart")

    event.create("large_cardboard_box")
        .translatableName("大型纸箱")
        .literalDescription("捕捉大型生物")
        .icon("create_biotech:large_cardboard_box")
        .method(consumePacks([
            [rp.conveying, 128, 20],
            [rp.logistics, 128, 20],
            [rp.fluid, 128, 20],
            [rp.smart, 128, 20],
            [rp.package, 128, 20],
        ]))
        .effect(unlockRecipe("create_biotech:cutting/large_cardboard_box"))
        .parent("package")

    event.create("package_accelerator")
        .translatableName("包裹加速器")
        .literalDescription("加快打包速度")
        .icon("createadditionallogistics:package_accelerator")
        .method(consumePacks([
            [rp.conveying, 128, 20],
            [rp.logistics, 128, 20],
            [rp.fluid, 128, 20],
            [rp.smart, 128, 20],
            [rp.package, 128, 20],
        ]))
        .effect(unlockRecipe("create:kjs/createadditionallogistics_package_accelerator"))
        .parent("package")

    event.create("package_editor")
        .translatableName("包裹编辑器")
        .literalDescription("自定义包裹地址")
        .icon("createadditionallogistics:package_editor")
        .method(consumePacks([
            [rp.conveying, 128, 20],
            [rp.logistics, 128, 20],
            [rp.fluid, 128, 20],
            [rp.smart, 128, 20],
            [rp.package, 128, 20],
        ]))
        .effect(unlockRecipe("create:kjs/createadditionallogistics_package_editor"))
        .parent("package")

    event.create("package_editor")
        .translatableName("覆铜货物蛙港")
        .literalDescription("哪面都能贴")
        .icon("fluidlogistics:copper_frogport")
        .method(consumePacks([
            [rp.conveying, 128, 20],
            [rp.logistics, 128, 20],
            [rp.fluid, 128, 20],
            [rp.smart, 128, 20],
            [rp.package, 128, 20],
        ]))
        .effect(unlockRecipe("create:kjs/fluidlogistics_copper_frogport"))
        .parent("package")

    event.create("inventory_access_port_bridge")
        .translatableName("拓展与桥接")
        .literalDescription("解锁容器拓展端口和容器桥接器的配方")
        .icon("create_connected:inventory_access_port")
        .method(consumePacks([
            [rp.conveying, 128, 20],
            [rp.logistics, 128, 20],
            [rp.fluid, 128, 20],
            [rp.smart, 128, 20],
            [rp.package, 128, 20],
        ]))
        .effect(unlockRecipes([
            "create:kjs/create_connected_inventory_access_port",
            "create_connected:crafting/kinetics/inventory_bridge"
        ]))
        .parent("package")

    event.create("fluid_logistics")
        .translatableName("流体包裹")
        .literalDescription("解锁流体打包机、拆包机和流体工厂仪表的配方")
        .icon("fluidlogistics:fluid_factory_gauge")
        .method(consumePacks([
            [rp.conveying, 128, 20],
            [rp.logistics, 128, 20],
            [rp.fluid, 128, 20],
            [rp.smart, 128, 20],
            [rp.package, 128, 20],
        ]))
        .effect(unlockRecipes([
            "create:kjs/fluidlogistics_fluid_packager",
            "fluidlogistics:fluid_repackager",
            "create:kjs/fluidlogistics_fluid_factory_gauge"
        ]))
        .parent("package")

    event.create("chemical")
        .translatableName("化工研究包")
        .literalDescription("解锁化工研究包的配方")
        .iconStacks('researchd:research_pack[researchd:research_pack="create_feature_engineering:chemical"]')
        .method(consumePacks([
            [rp.conveying, 512, 20],
            [rp.logistics, 512, 20],
            [rp.fluid, 512, 20],
            [rp.smart, 512, 20],
        ]))
        .effect(unlockRecipe("vintageimprovements:kjs/researchd_research_pack"))
        .parents(["smart", "pumpjack", "vacuum_chamber"])

    event.create("magnetoelectric_core")
        .translatableName("磁电核心")
        .literalDescription("解锁磁电核心的配方")
        .icon("anvilcraft:magnetoelectric_core")
        .method(consumePacks([
            [rp.conveying, 256, 20],
            [rp.logistics, 256, 20],
            [rp.fluid, 256, 20],
            [rp.smart, 256, 20],
            [rp.chemical, 256, 20],
        ]))
        .effect(unlockRecipe("create_feature_engineering:magnetoelectric_core"))
        .parent("chemical")

    event.create("circuit_board")
        .translatableName("电路板")
        .literalDescription("解锁电路板的配方")
        .icon("anvilcraft:circuit_board")
        .method(consumePacks([
            [rp.conveying, 256, 20],
            [rp.logistics, 256, 20],
            [rp.fluid, 256, 20],
            [rp.smart, 256, 20],
            [rp.chemical, 256, 20],
        ]))
        .effect(unlockRecipes([
            "create:kjs/anvilcraft_circuit_board",
            "create:kjs/anvilcraft_circuit_board_2"
        ]))
        .parent("chemical")

    event.create("piezoelectric_crystal")
        .translatableName("压电晶体")
        .literalDescription("解锁压电晶体的配方")
        .icon("anvilcraft:piezoelectric_crystal")
        .method(consumePacks([
            [rp.conveying, 256, 20],
            [rp.logistics, 256, 20],
            [rp.fluid, 256, 20],
            [rp.smart, 256, 20],
            [rp.chemical, 256, 20],
        ]))
        .effect(unlockRecipes([
            "anvilcraft:piezoelectric_crystal",
            "anvilcraft:piezoelectric_crystal_amethyst"
        ]))
        .parent("chemical")

    event.create("transmission_pole")
        .translatableName("输电杆")
        .literalDescription("解锁输电杆的配方")
        .icon("anvilcraft:transmission_pole")
        .method(consumePacks([
            [rp.conveying, 256, 20],
            [rp.logistics, 256, 20],
            [rp.fluid, 256, 20],
            [rp.smart, 256, 20],
            [rp.chemical, 256, 20],
        ]))
        .effect(unlockRecipe("anvilcraft:transmission_pole"))
        .parent("chemical")

    event.create("load_monitor")
        .translatableName("负载监视器")
        .literalDescription("解锁负载监视器的配方")
        .icon("anvilcraft:load_monitor")
        .method(consumePacks([
            [rp.conveying, 256, 20],
            [rp.logistics, 256, 20],
            [rp.fluid, 256, 20],
            [rp.smart, 256, 20],
            [rp.chemical, 256, 20],
        ]))
        .effect(unlockRecipe("anvilcraft:load_monitor"))
        .parent("magnetoelectric_core")

    event.create("induction_light")
        .translatableName("电感灯")
        .literalDescription("解锁电感灯的配方")
        .icon("anvilcraft:induction_light")
        .method(consumePacks([
            [rp.conveying, 256, 20],
            [rp.logistics, 256, 20],
            [rp.fluid, 256, 20],
            [rp.smart, 256, 20],
            [rp.chemical, 256, 20],
        ]))
        .effect(unlockRecipe("anvilcraft:induction_light"))
        .parent("magnetoelectric_core")

    event.create("charge_collector")
        .translatableName("集电器")
        .literalDescription("解锁集电器的配方")
        .icon("anvilcraft:charge_collector")
        .method(consumePacks([
            [rp.conveying, 256, 20],
            [rp.logistics, 256, 20],
            [rp.fluid, 256, 20],
            [rp.smart, 256, 20],
            [rp.chemical, 256, 20],
        ]))
        .effect(unlockRecipe("anvilcraft:charge_collector"))
        .parent("magnetoelectric_core")

    event.create("heater")
        .translatableName("电加热器")
        .literalDescription("解锁电加热器的配方")
        .icon("anvilcraft:heater")
        .method(consumePacks([
            [rp.conveying, 256, 20],
            [rp.logistics, 256, 20],
            [rp.fluid, 256, 20],
            [rp.smart, 256, 20],
            [rp.chemical, 256, 20],
        ]))
        .effect(unlockRecipe("anvilcraft:heater"))
        .parent("magnetoelectric_core")

    event.create("diesel_engine")
        .translatableName("柴油引擎")
        .literalDescription("解锁柴油引擎的配方")
        .icon("createdieselgenerators:diesel_engine")
        .method(consumePacks([
            [rp.conveying, 256, 20],
            [rp.logistics, 256, 20],
            [rp.fluid, 256, 20],
            [rp.smart, 256, 20],
            [rp.chemical, 256, 20],
        ]))
        .effect(unlockRecipe("create:kjs/createdieselgenerators_diesel_engine"))
        .parent("chemical")

    event.create("lead_acid_battery")
        .translatableName("铅酸蓄电池")
        .literalDescription("解锁铅酸蓄电池的配方")
        .icon("anvilcraftextrapower:lead_acid_battery")
        .method(consumePacks([
            [rp.conveying, 256, 20],
            [rp.logistics, 256, 20],
            [rp.fluid, 256, 20],
            [rp.smart, 256, 20],
            [rp.chemical, 256, 20],
        ]))
        .effect(unlockRecipe("create:kjs/anvilcraftextrapower_lead_acid_battery_empty"))
        .parent("chemical")

    event.create("template_panel")
        .translatableName("智能工厂")
        .literalDescription("解锁模板仪表、进程面板和工作仓库的配方")
        .icon("createimp:template_panel")
        .method(consumePacks([
            [rp.conveying, 256, 20],
            [rp.logistics, 256, 20],
            [rp.fluid, 256, 20],
            [rp.smart, 256, 20],
            [rp.chemical, 256, 20],
        ]))
        .effect(unlockRecipes([
            "create:kjs/createimp_template_panel",
            "create:kjs/createimp_work_warehouse",
            "create:kjs/createimp_process_manager"
        ]))
        .parent("chemical")

    event.create("electromagnet")
        .translatableName("电磁铁")
        .literalDescription("解锁电磁铁的配方")
        .icon("anvilcraftextrapower:electromagnet")
        .method(consumePacks([
            [rp.conveying, 256, 20],
            [rp.logistics, 256, 20],
            [rp.fluid, 256, 20],
            [rp.smart, 256, 20],
            [rp.chemical, 256, 20],
        ]))
        .effect(unlockRecipe("anvilcraftextrapower:electromagnet"))
        .parent("magnetoelectric_core")

    event.create("charger")
        .translatableName("充放电")
        .literalDescription("解锁充电器和放电器的配方")
        .icon("anvilcraft:charger")
        .method(consumePacks([
            [rp.conveying, 256, 20],
            [rp.logistics, 256, 20],
            [rp.fluid, 256, 20],
            [rp.smart, 256, 20],
            [rp.chemical, 256, 20],
        ]))
        .effect(unlockRecipes([
            "anvilcraft:discharger",
            "anvilcraft:charger"
        ]))
        .parent("magnetoelectric_core")

    event.create("trading_station")
        .translatableName("交易站")
        .literalDescription("解锁交易站的配方")
        .icon("anvilcraft:trading_station")
        .method(consumePacks([
            [rp.conveying, 256, 20],
            [rp.logistics, 256, 20],
            [rp.fluid, 256, 20],
            [rp.smart, 256, 20],
            [rp.chemical, 256, 20],
        ]))
        .effect(unlockRecipe("create:kjs/anvilcraft_trading_station"))
        .parent("circuit_board")

    event.create("batch_mechanical_crafter_repackager")
        .translatableName("批量合成")
        .literalDescription("解锁批量动力合成器、批量理包机的配方")
        .icon("createimp:batch_mechanical_crafter")
        .method(consumePacks([
            [rp.conveying, 256, 20],
            [rp.logistics, 256, 20],
            [rp.fluid, 256, 20],
            [rp.smart, 256, 20],
            [rp.chemical, 256, 20],
        ]))
        .effect(unlockRecipes([
            "create_feature_engineering:batch_mechanical_crafter",
            "create_feature_engineering:batch_repackager_from_packager",
            "create_feature_engineering:batch_repackager_from_repackager"
        ]))
        .parent("circuit_board")

    event.create("better_fluid_logistics")
        .translatableName("更好的流体物流")
        .literalDescription("解锁管道、泵等物品的配方")
        .icon("anvilcraft:pipe")
        .method(consumePacks([
            [rp.conveying, 256, 20],
            [rp.logistics, 256, 20],
            [rp.fluid, 256, 20],
            [rp.smart, 256, 20],
            [rp.chemical, 256, 20],
        ]))
        .effect(unlockRecipes([
            "create:kjs/anvilcraft_control_valve",
            "create:kjs/anvilcraft_pump",
            "anvilcraft:drain",
            "anvilcraft:check_valve",
            "create:kjs/anvilcraft_pipe",
        ]))
        .parents(["magnetoelectric_core", "smart_fluid_pipe", "fluid_pump", "circuit_board"])
})
