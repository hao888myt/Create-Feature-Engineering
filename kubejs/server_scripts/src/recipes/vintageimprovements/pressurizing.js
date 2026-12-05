ServerEvents.recipes(event => {
    let vintageimprovements = event.recipes.vintageimprovements

    let removes = [
        "anvilcraft:fast_cooking/hardened_resin"
    ].forEach(recipe => {
        event.remove(recipe)
    })

    // 润滑油
    vintageimprovements.pressurizing(Fluid.of("create_feature_engineering:lubricant", 50),
        Fluid.of("create_feature_engineering:heavy_oil", 100))
        .heated()
        .processingTime(100)

    // 单晶硅板
    vintageimprovements.pressurizing(CreateItem.of("create_feature_engineering:silicon_sheet", 0.5),
        Ingredient.of("#spectrum:gemstone_clusters"))
        .heated()
        .processingTime(100)

    // 黑曜石
    vintageimprovements.pressurizing(Item.of("minecraft:obsidian", 2),
        [
            Fluid.of("minecraft:lava", 500),
            Fluid.of("minecraft:water", 500)
        ])
        .processingTime(100)

    // 硬化树脂
    vintageimprovements.pressurizing(Item.of("anvilcraft:hardend_resin", 2),
        [
            Fluid.of("create_feature_engineering:petroleum_gas", 200),
            Item.of("anvilcraft:resin")
        ])
        .heated()
        .processingTime(100)

    // 煤炭
    vintageimprovements.pressurizing(Item.of("minecraft:coal", 3),
        [
            Fluid.of("createdieselgenerators:crude_oil", 100),
            Ingredient.of("#minecraft:logs", 2)
        ])
        .heated()
        .processingTime(100)

    // 盐酸
    vintageimprovements.pressurizing(Fluid.of("create_feature_engineering:hydrochloric_acid", 200),
        [
            Fluid.of("anvilcraft:hydrogen", 100),
            Fluid.of("create_feature_engineering:chlorine", 100),
        ])
        .heated()
        .processingTime(100)
})
