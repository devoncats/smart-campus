import express from "express";
import routeApi from "./api/route.js";

const app = express();
app.use(express.json());

// register API route
app.use("/api", routeApi);

app.listen(3001, () => console.log("Backend running on port 3001"));
