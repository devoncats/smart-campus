import express from "express";
import { buildGraph, findNearestNode, aStarSearch, svgForPath } from "../services/routeEngine.js";

const router = express.Router();
const { nodesMap, adjacency } = buildGraph();

router.post("/route", (req, res) => {
  const { start, end } = req.body;
  if (!start || !end) return res.status(400).json({ error: "start and end required" });

  const startKey = findNearestNode(start, nodesMap);
  const endKey = findNearestNode(end, nodesMap);

  if (!startKey || !endKey) return res.status(404).json({ error: "no nearest nodes found" });

  const pathKeys = aStarSearch(startKey, endKey, nodesMap, adjacency);
  if (!pathKeys) return res.status(404).json({ error: "no path found" });

  const svgPerFloor = svgForPath(pathKeys, nodesMap);
  res.json({ path: pathKeys, svgPerFloor });
});

export default router;
