import React from "react";

export default function TaskCard({ task }) {
  return (
    <div className="bg-white p-3 rounded shadow cursor-pointer hover:shadow-md transition border">
      <h3 className="font-semibold">{task.title}</h3>
      <p className="text-sm text-gray-500">{task.description}</p>

      {task.assignedTo && (
        <p className="text-xs text-blue-600 mt-1">
          Assigned: {task.assignedTo.name}
        </p>
      )}
    </div>
  );
}
