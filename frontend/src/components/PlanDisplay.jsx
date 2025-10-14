import React from "react";

const PlanDisplay = ({ plan }) => {
  if (!plan) return null;

  // Handle both cases: valid array or fallback text
  if (!Array.isArray(plan)) {
    return (
      <div className="mt-6 w-3/4">
        <h2 className="text-xl font-semibold mb-2">📋 Suggested Plan</h2>
        <p>{typeof plan === "string" ? plan : "Invalid plan format."}</p>
      </div>
    );
  }

  return (
    <div className="mt-6 w-3/4">
      <h2 className="text-xl font-semibold mb-4">📋 Suggested Plan</h2>
      <ul className="space-y-3">
        {plan.map((task, index) => (
          <li key={index} className="border p-4 rounded-lg shadow-sm bg-white">
            <h3 className="font-bold text-gray-800">
              Task {index + 1}: {task.task_breakdown}
            </h3>
            {task.dependencies?.length > 0 && (
              <p className="text-sm text-gray-600 mt-1">
                🔗 Depends on: {task.dependencies.join(", ")}
              </p>
            )}
            <p className="text-sm text-blue-600 mt-1">
              ⏱️ Estimated Timeline: {task.estimated_timeline}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PlanDisplay;
