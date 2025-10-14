import React from 'react';

// Icon component for visual flair in the cards
const TaskIcon = () => (
  <div className="absolute -left-5 top-5 h-10 w-10 bg-blue-600 rounded-full flex items-center justify-center text-white ring-8 ring-gray-50">
    <svg className="h-6 w-6" xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
    </svg>
  </div>
);

function PlanDisplay({ plan }) {
  // --- Debugging Line ---
  // console.log("Data received by PlanDisplay:", plan);

  // More robust guard clause: checks for the existence of the tasks array and that it's not empty.
  if (!plan || !Array.isArray(plan.tasks) || plan.tasks.length === 0) {
    // You can optionally return a message if the AI gives an empty plan
    // return <p className="text-center text-gray-500 mt-8">The AI could not generate a plan for this goal.</p>;
    return null;
  }

  return (
    // Add a subtle fade-in animation
    <div className="max-w-4xl w-full mx-auto animate-fadeIn">
      <header className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800">
          Your Roadmap to: <span className="text-blue-600">"{plan.main_goal}"</span>
        </h2>
      </header>

      {/* This is the timeline container */}
      <div className="relative pl-8 border-l-4 border-blue-200">
        {plan.tasks.map((task) => (
          <div key={task.id} className="relative mb-8">
            <TaskIcon />
            <div className="ml-4 p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="flex justify-between items-start gap-4">
                {/* Main task details */}
                <div className="flex-grow">
                  <h3 className="text-lg font-semibold text-gray-900">{task.task_breakdown}</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    <strong>Dependencies:</strong> 
                    {/* Defensive check: Ensure dependencies is an array before joining */}
                    {Array.isArray(task.dependencies) && task.dependencies.length > 0
                      ? task.dependencies.join(', ')
                      : 'None'}
                  </p>
                </div>
                {/* Deadline badge */}
                <div className="flex-shrink-0 mt-1 px-3 py-1 text-xs font-semibold text-blue-800 bg-blue-100 rounded-full">
                  {task.suggested_deadlines}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlanDisplay;