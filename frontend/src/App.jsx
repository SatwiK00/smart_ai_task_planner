import React, { useState } from "react";
import axios from "axios";
import PlanDisplay from "./components/PlanDisplay";

const API_ENDPOINT = "http://localhost:5000/api/planner";

function App() {
  const [goal, setGoal] = useState("");
  const [plan, setPlan] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!goal.trim()) {
      setError("Please enter a goal to get started.");
      return;
    }

    setIsLoading(true);
    setPlan(null);
    setError("");

    try {
      const response = await axios.post(API_ENDPOINT, { goal });

      // Backend returns { goal, plan } → normalize for PlanDisplay
      const raw = response.data;
      const normalizedPlan = {
        main_goal: raw.goal || "Generated Plan",
        tasks: Array.isArray(raw.plan)
          ? raw.plan.map((t, index) => ({
              id: index + 1,
              task_breakdown: t.task_breakdown || "No description provided.",
              dependencies: t.dependencies || [],
              suggested_deadlines:
                t.estimated_timeline || t.suggested_deadlines || "N/A",
            }))
          : [],
      };

      setPlan(normalizedPlan);
    } catch (err) {
      console.error("❌ Error fetching plan:", err);
      setError("An error occurred while generating the plan. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased">
      <main className="container mx-auto px-4 py-8 md:py-16">
        <header className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 tracking-tight">
            From <span className="text-blue-600">Idea</span> to Actionable{" "}
            <span className="text-blue-600">Plan</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Describe your goal, and let our AI craft a detailed, step-by-step roadmap to help you achieve it.
          </p>
        </header>

        {/* Input Form */}
        <div className="mt-10 max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="relative">
            <input
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g., Build a personal portfolio website in one month"
              className="w-full pl-4 pr-32 py-4 text-gray-900 bg-white border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="absolute inset-y-0 right-0 m-1.5 px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-full shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? "Generating..." : "Generate Plan"}
            </button>
          </form>
          {error && <p className="mt-2 text-sm text-red-600 text-center">{error}</p>}
        </div>

        {/* Results Section */}
        <div className="mt-12">
          {isLoading && (
            <div className="flex flex-col items-center text-center">
              <p className="font-semibold text-gray-700">
                AI is building your roadmap...
              </p>
              <div className="mt-4 w-48 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 rounded-full animate-pulse"></div>
              </div>
            </div>
          )}
          {plan && <PlanDisplay plan={plan} />}
        </div>
      </main>
    </div>
  );
}

export default App;
