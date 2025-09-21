export default [

    {

        floor: 3,

        nodes: [
            
            { id: "pasillo1", x: 22.208, y: 306.05, neighbors: ["pasillo2", "ban̄o1", "escalera1"] },
            { id: "ban̄o1", x: 22.208, y: 275.945, neighbors: ["pasillo1"] },
            { id: "escalera1", x: 22.208, y: 330.357, neighbors: ["pasillo1"], connectsTo: { floor: 2, node: "stairs_1" },},

            { id: "pasillo2", x: 53.219, y: 306.05, neighbors: ["pasillo1","pasillo3","3-401","3-402","3-403","3-404","3-405","3-406","3-407","3-408","3-409","3-410"] },
            { id: "3-401", x: 146.884, y: 323.232, neighbors: ["pasillo2"] },
            { id: "3-402", x: 178.524, y: 323.232, neighbors: ["pasillo2"] },
            { id: "3-403", x: 115.872, y: 323.232, neighbors: ["pasillo2"] },
            { id: "3-404", x: 84.440, y: 323.232, neighbors: ["pasillo2"] },
            { id: "3-405", x: 53.219, y: 323.232, neighbors: ["pasillo2"]},
            { id: "3-406", x: 53.219, y: 275.945, neighbors: ["pasillo2"]},
            { id: "3-407", x: 84.441, y: 275.945, neighbors: ["pasillo2"] },
            { id: "3-408", x: 115.872, y: 275.945, neighbors: ["pasillo2"]},
            { id: "3-409", x: 146.884, y: 275.945, neighbors: ["pasillo2"]},
            { id: "3-410", x: 178.524, y: 275.945, neighbors: ["pasillo2"] },

            { id: "pasillo3", x: 209.955, y: 275.945, neighbors: ["pasillo2","pasillo4","pasillo6", "UMA-10"] },
            { id: "UMA-10", x: 226.09, y: 286.354, neighbors: ["pasillo3"] },
            
            { id: "pasillo4", x: 212.889, y: 166.775, neighbors: ["pasillo3","pasillo5","pasillo8","3-411","3-412","ban̄o2","3-423","UMA-12"] },
            { id: "3-411", x: 185.057, y: 251.196, neighbors: ["pasillo4"] },
            { id: "3-412", x: 185.057, y: 227.518, neighbors: ["pasillo4"] },
            { id: "ban̄o2", x: 185.057, y: 198.625, neighbors: ["pasillo4"] },
            { id: "3-423", x: 226.09, y: 227.518, neighbors: ["pasillo4"] },
            { id: "UMA-12", x: 226.09, y: 198.625, neighbors: ["pasillo4"] },
            
            { id: "pasillo5", x: 185.057, y: 143.363, neighbors: ["pasillo4","3-424","3-425","3-426","3-427","3-428","3-429"] },
            { id: "3-424", x: 226.09, y: 166.775, neighbors: ["pasillo5"] },
            { id: "3-425", x: 250.816, y: 166.775, neighbors: ["pasillo5"] },
            { id: "3-426", x: 245.577, y: 98.872, neighbors: ["pasillo5"] },
            { id: "3-427", x: 216.959, y: 98.872, neighbors: ["pasillo5"] },
            { id: "3-428", x: 185.057, y: 98.872, neighbors: ["pasillo5"] },
            { id: "3-429", x: 185.057, y: 166.775, neighbors: ["pasillo5"] },
            
            { id: "pasillo6", x: 226.09, y: 333.106, neighbors: ["pasillo3", "pasillo7", "CDC", "escalera2"] },
            { id: "CDC", x: 259.826, y: 358.855, neighbors: ["pasillo6"] },
            { id: "escalera2", x: 226.09, y: 313.409, neighbors: ["pasillo1"], connectsTo: { floor: 2, node: "stairs_1" },},
            
            { id: "pasillo7", x: 284.342, y: 282.582, neighbors: ["pasillo6", "pasillo10","3-413", "UMA-11", "CE", "servicioTecnico", "almacen"] },
            { id: "3-413", x: 297.753, y: 336.853, neighbors: ["pasillo7"] },
            { id: "UMA-11", x: 297.753, y: 306.05, neighbors: ["pasillo7"] },
            { id: "CE", x: 297.753, y: 282.582, neighbors: ["pasillo7"] },
            { id: "servicioTecnico", x: 259.826, y: 313.409, neighbors: ["pasillo7"] },
            { id: "almacen", x: 247.044, y: 286.354, neighbors: ["pasillo7"] },

            { id: "pasillo8", x: 226.09, y: 259.392, neighbors: ["pasillo4","pasillo10","3-414","3-415","3-416","3-417","3-418","3-419","3-420","3-421","3-422","ban̄o3","servidores"] },
            { id: "3-414", x: 374.653, y: 275.945, neighbors: ["pasillo8"] },
            { id: "3-415", x: 408.18, y: 275.945, neighbors: ["pasillo8"] },
            { id: "3-416", x: 439.401, y: 275.945, neighbors: ["pasillo8"]  },
            { id: "3-417", x: 439.401, y: 227.518, neighbors: ["pasillo8"]  },
            { id: "3-418", x: 408.18, y: 227.518, neighbors: ["pasillo8"] },
            { id: "3-419", x: 227.518, y: 227.518, neighbors: ["pasillo8"]  },
            { id: "3-420", x: 313.049, y: 227.518, neighbors: ["pasillo8"]  },
            { id: "3-421", x: 281.199, y: 227.518, neighbors: ["pasillo8"] },
            { id: "3-422", x: 250.816, y: 227.518, neighbors: ["pasillo8"] },
            { id: "ban̄o3", x: 346.156, y: 227.518, neighbors: ["pasillo8"] },
            { id: "servidores", x: 226.09, y: 275.945, neighbors: ["pasillo8"] },

            { id: "pasillo9", x: 327.508, y: 282.582, neighbors: ["pasillo10","3-433","3-432","oficina430"] },
            { id: "3-433", x: 346.156, y: 354.244, neighbors: ["pasillo9"] },
            { id: "3-432", x: 346.156, y: 336.853, neighbors: ["pasillo9"] },
            { id: "oficina430", x: 297.753, y: 282.582, neighbors: ["pasillo9"] },

            { id: "pasillo10", x: 284.342, y: 275.945, neighbors: ["pasillo8","pasillo9","pasillo7", "escalera3"] },
            { id: "escalera3", x: 346.156, y: 282.582, neighbors: ["pasillo1"], connectsTo: { floor: 2, node: "stairs_1" },},

           
        ],

    },

];