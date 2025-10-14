import express from "express";
import { generatePlan } from "../controllers/plannerController.js";
import TaskPlan from "../models/TaskPlan.js";

const router = express.Router();

router.post("/", generatePlan);

// optional: get all stored plans
router.get("/", async (req, res) => {
  try {
    const plans = await TaskPlan.find().sort({ createdAt: -1 });
    res.json(plans);
  } catch (err) {
    res.status(500).json({ message: "Error fetching plans" });
  }
});

export default router;
