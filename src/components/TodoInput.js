import React, { useState } from "react";

export default function TodoInput({ onAdd }) {
  const [title, setTitle] = useState("");

  const handleSubmit = () => {
    if (!title.trim()) return;
    onAdd(title);
    setTitle("");
  };

  return (
    <div className="flex items-center gap-3 bg-white shadow-lg rounded-xl p-4">
      <input
        className="flex-1 border p-2 rounded-lg focus:ring focus:ring-blue-300"
        type="text"
        placeholder="Enter new task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        Add
      </button>
    </div>
  );
}
