[
  {
    floor: 1,
    nodes: [
      { id: "entrance", x: 50, y: 250, neighbors: ["hall1"] },
      {
        id: "hall1",
        x: 150,
        y: 250,
        neighbors: ["entrance", "hall2", "stairs_1"],
      },
      { id: "hall2", x: 300, y: 250, neighbors: ["hall1", "room101"] },
      {
        id: "room101",
        x: 400,
        y: 250,
        neighbors: ["hall2"],
        label: "Room 101",
      },
      {
        id: "stairs_1",
        x: 150,
        y: 150,
        neighbors: ["hall1"],
        connectsTo: { floor: 2, node: "stairs_2" },
      },
    ],
  },
  {
    floor: 2,
    nodes: [
      {
        id: "stairs_2",
        x: 150,
        y: 150,
        neighbors: ["hall3"],
        connectsTo: { floor: 1, node: "stairs_1" },
      },
      { id: "hall3", x: 150, y: 250, neighbors: ["stairs_2", "room201"] },
      {
        id: "room201",
        x: 300,
        y: 250,
        neighbors: ["hall3"],
        label: "Room 201",
      },
    ],
  },
  {
    floor: 3,
    nodes: [
      { id: "3-422", x: 250.816, y: 227.518, neighbors: ["3-423???", "3-421"] },
      { id: "3-421", x: 281.199, y: 227.518, neighbors: ["3-422", "3-420"] },
      { id: "3-420", x: 313.049, y: 227.518, neighbors: ["3-421", "ban̄01"] },
      { id: "ban̄01", x: 346.156, y: 227.518, neighbors: ["3-420", "3-419"] },
      { id: "3-419", x: 227.518, y: 227.518, neighbors: ["3-418", "ban̄01"] },
      { id: "3-418", x: 408.18, y: 227.518, neighbors: ["3-419", "3-417"] },
      { id: "3-417", x: 439.401, y: 227.518, neighbors: ["3-418"] },
      { id: "3-416", x: 439.401, y: 275.945, neighbors: ["3-417"] },
      { id: "3-415", x: 408.18, y: 275.945, neighbors: ["3-416", "3-414"] },
      { id: "3-414", x: 374.653, y: 275.945, neighbors: ["3-415"] },
      {
        id: "escalera2",
        x: 346.156,
        y: 282.582,
        neighbors: ["hall3"],
        connectsTo: { floor: 1, node: "stairs_1" },
      },
    ],
  },
];
