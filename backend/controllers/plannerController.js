import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import TaskPlan from "../models/TaskPlan.js";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const generatePlan = async (req, res) => {
  try {
    const { goal } = req.body;
    
    // Validate input
    if (!goal || !goal.trim()) {
      return res.status(400).json({ message: "Goal is required" });
    }
    
    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      console.error("❌ GEMINI_API_KEY is not configured");
      return res.status(500).json({ message: "AI service not configured" });
    }
    
    console.log("🚀 Generating plan for goal:", goal);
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

    console.log("📝 Sending prompt to Gemini AI...");
    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();
    
    console.log("🤖 Raw AI response:", text.substring(0, 200) + "...");

    // Clean up unwanted formatting
    const cleanText = text
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .replace(/\n/g, "")
      .trim();

    let plan;
    try {
      plan = JSON.parse(cleanText);
      console.log("✅ Successfully parsed AI response as JSON");
    } catch (error) {
      console.warn("⚠️ Failed to parse AI response as JSON:", error.message);
      console.warn("Raw response:", cleanText);
      plan = cleanText;
    }

    // Save to MongoDB
    try {
      const savedPlan = await TaskPlan.create({ goal, plan });
      console.log("✅ Plan saved to database:", savedPlan._id);
    } catch (dbError) {
      console.warn("⚠️ Failed to save to database:", dbError.message);
      // Continue anyway - we can still return the plan
    }

    res.json({ goal, plan });
  } catch (error) {
    console.error("❌ Gemini API Error:", error);
    console.error("Error details:", {
      message: error.message,
      code: error.code,
      status: error.status
    });
    res.status(500).json({ 
      message: "Error generating plan with Gemini",
      error: error.message 
    });
  }
};
