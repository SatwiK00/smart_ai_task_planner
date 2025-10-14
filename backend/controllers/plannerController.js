import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import TaskPlan from "../models/TaskPlan.js";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const generatePlan = async (req, res) => {
  try {
    const { goal } = req.body;
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
You are a project planning assistant.

Break down the following goal into actionable tasks.  
Each task must include:
- "task_breakdown": a short description of what needs to be done  
- "dependencies": list of task names it depends on (empty if none)  
- "estimated_timeline": how long the task will take or when it should be done  

Return ONLY valid JSON in the format below — no markdown, no backticks.

[
  {
    "task_breakdown": "Description of task",
    "dependencies": ["Previous Task 1", "Previous Task 2"],
    "estimated_timeline": "e.g., Day 1-2 or 2 days"
  }
]

Goal: ${goal}
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();

    // Clean up unwanted formatting
    const cleanText = text
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .replace(/\n/g, "")
      .trim();

    let plan;
    try {
      plan = JSON.parse(cleanText);
    } catch (error) {
      console.warn("⚠️ Failed to parse AI response as JSON. Returning raw text instead.");
      plan = cleanText;
    }

    // Save to MongoDB
    const savedPlan = await TaskPlan.create({ goal, plan });
    console.log("✅ Plan saved:", savedPlan._id);

    res.json({ goal, plan });
  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ message: "Error generating plan with Gemini" });
  }
};
