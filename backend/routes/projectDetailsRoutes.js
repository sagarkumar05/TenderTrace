import express from "express";
import { getProjectDetails } from "../controllers/projectController.js";

const router = express.Router();

console.log("✅ projectDetailsRoutes loaded");

router.get("/:id", getProjectDetails);

export default router;