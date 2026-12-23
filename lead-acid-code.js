elements.sulfuric_acid = {
    color: ["#d4e857", "#c5db3b"],
    behavior: behaviors.LIQUID,
    category: "liquids",
    state: "liquid",
    conduct: 1,
    reactions: {
        "lead": {
            func: function(a, b) {
                if (!b.charge && !b.chargeCD) { b.charge = 1; }
                if (Math.random() < 0.0002) {
                    changePixel(b, "pbso4");
                    changePixel(a, "water");
                }
            }
        },
        "pbo2": {
            func: function(a, b) {
                if (!b.charge && !b.chargeCD) { b.charge = 1; }
                if (Math.random() < 0.0002) {
                    changePixel(b, "pbso4");
                    changePixel(a, "water");
                }
            }
        }
    }
};

elements.pbo2 = {
    color: ["#3b2f2f", "#4a3b3b"],
    behavior: behaviors.WALL,
    category: "solids",
    state: "solid",
    conduct: 1
};

elements.pbso4 = {
    color: ["#e0e0e0", "#cccccc"],
    behavior: behaviors.WALL,
    category: "solids",
    state: "solid",
    conduct: 1,
    tick: function(p) {
        if (p.charge && Math.random() < 0.05) {
            changePixel(p, Math.random() < 0.5 ? "lead" : "pbo2");
        }
    }
};
