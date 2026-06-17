import { Router } from "express";
import { auth } from "../auth/routes/index.js";
import { event } from "../events/routes/index.js";

const allRoutes = Router();

allRoutes.use("/auth", auth);
allRoutes.use("/event", event);

export { allRoutes };