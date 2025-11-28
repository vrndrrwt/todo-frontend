import React from "react";

export default function TodoItem({ task, onToggle, onDelete }) {
  return (
    <div className="flex justify-between items-center bg-white rounded-xl shadow p-4 my-2">
      <div
        className={`text-lg ${
          task.completed ? "line-through text-gray-400" : "text-gray-800"
        }`}
      >
        {task.title}
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => onToggle(task)}
          className="px-3 py-1 rounded-lg bg-green-500 text-white hover:bg-green-600"
        >
          {task.completed ? "Undo" : "Done"}
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="px-3 py-1 rounded-lg bg-red-500 text-white hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
