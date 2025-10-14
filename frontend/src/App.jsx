import React, { useState } from "react";
import axios from "axios";
import PlanDisplay from "./components/PlanDisplay"; // Import the display component

// Local backend endpoint
const API_ENDPOINT = "http://localhost:5000/api/planner";

function App() {
  const [goal, setGoal] = useState("");
  const [plan, setPlan] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!goal.trim()) return;

    setIsLoading(true);
    setPlan(null);
    setError("");

    try {
      const response = await axios.post(API_ENDPOINT, { goal });

      // ✅ Backend returns { goal, plan }
      // The `plan` is the actual array we want to display
      const planData = response.data.plan;

      setPlan(planData);
    } catch (err) {
      console.error("❌ Error fetching plan:", err);
      setError("Failed to generate a plan. The AI might be busy. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center mt-12 p-4 min-h-screen w-full bg-gray-50">
      <h1 className="text-4xl font-bold mb-2 text-center">🧠 Smart Task Planner</h1>
      <p className="text-gray-600 mb-6 text-center">
        Let AI break down your goals into actionable steps with timelines.
      </p>

      {/* Form Section */}
      <form onSubmit={handleSubmit} className="w-full max-w-2xl flex gap-2">
        <input
          type="text"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="e.g., Launch a new SaaS product in 3 months"
          className="flex-grow border p-3 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-blue-600 text-white px-6 py-3 font-semibold rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed"
        >
          {isLoading ? "Generating..." : "Generate Plan"}
        </button>
      </form>

      {/* Conditional Rendering */}
      {isLoading && (
        <p className="mt-8 text-gray-600 animate-pulse">
          ⏳ Analyzing your goal and building a plan...
        </p>
      )}
      {error && (
        <p className="mt-8 text-red-600 bg-red-100 p-4 rounded-md w-full max-w-2xl text-center">
          {error}
        </p>
      )}

      {/* Display Plan */}
      {plan && <PlanDisplay plan={plan} />}
    </div>
  );
}

export default App;
