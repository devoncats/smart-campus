import floors from "../graph/floors" assert { type: "js" };

let nodesMap = new Map();
let adjacency = new Map();

export function buildGraph() {
  if (nodesMap.size > 0) return { nodesMap, adjacency }; // already built

  floors.forEach((floor) => {
    floor.nodes.forEach((node) => {
      const key = `${floor.floor}:${node.id}`;
      nodesMap.set(key, { ...node, floor: floor.floor });

      // build adjacency
      adjacency.set(key, node.neighbors.map(n => `${floor.floor}:${n}`));
    });
  });

  return { nodesMap, adjacency };
}

export function findNearestNode(pos, nodesMap) {
  let nearest = null;
  let minDist = Infinity;

  for (const [key, node] of nodesMap.entries()) {
    if (node.floor !== pos.floor) continue;
    const dx = node.x - pos.x;
    const dy = node.y - pos.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < minDist) {
      nearest = key;
      minDist = dist;
    }
  }

  return nearest;
}

// Simple A* Implementation
export function aStarSearch(startKey, endKey, nodesMap, adjacency) {
  const openSet = new Set([startKey]);
  const cameFrom = new Map();
  const gScore = new Map([[startKey, 0]]);
  const fScore = new Map([[startKey, heuristic(startKey, endKey, nodesMap)]]);

  while (openSet.size > 0) {
    let current = [...openSet].reduce((a, b) =>
      fScore.get(a) < fScore.get(b) ? a : b
    );

    if (current === endKey) return reconstructPath(cameFrom, current);

    openSet.delete(current);
    for (const neighbor of adjacency.get(current) || []) {
      const tentativeG = gScore.get(current) + distance(current, neighbor, nodesMap);
      if (tentativeG < (gScore.get(neighbor) ?? Infinity)) {
        cameFrom.set(neighbor, current);
        gScore.set(neighbor, tentativeG);
        fScore.set(neighbor, tentativeG + heuristic(neighbor, endKey, nodesMap));
        openSet.add(neighbor);
      }
    }
  }

  return null;
}

function heuristic(aKey, bKey, nodesMap) {
  const a = nodesMap.get(aKey);
  const b = nodesMap.get(bKey);
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

function distance(aKey, bKey, nodesMap) {
  const a = nodesMap.get(aKey);
  const b = nodesMap.get(bKey);
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
}

function reconstructPath(cameFrom, current) {
  const path = [current];
  while (cameFrom.has(current)) {
    current = cameFrom.get(current);
    path.unshift(current);
  }
  return path;
}

export function svgForPath(pathKeys, nodesMap) {
  const perFloor = {};
  pathKeys.forEach((key) => {
    const n = nodesMap.get(key);
    if (!perFloor[n.floor]) perFloor[n.floor] = [];
    perFloor[n.floor].push([n.x, n.y]);
  });

  const result = {};
  for (const floor in perFloor) {
    const points = perFloor[floor].map(([x, y]) => `${x},${y}`).join(" ");
    result[floor] = `<polyline points="${points}" fill="none" stroke="red" stroke-width="3"/>`;
  }

  return result;
}