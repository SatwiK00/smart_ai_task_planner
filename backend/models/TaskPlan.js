import mongoose from "mongoose";

const taskPlanSchema = new mongoose.Schema({
  goal: { type: String, required: true },
  plan: { type: mongoose.Schema.Types.Mixed, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("TaskPlan", taskPlanSchema);
