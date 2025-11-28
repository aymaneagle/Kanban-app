import React, { useState } from "react";
import { useCreateTaskMutation } from "../api/api";

export default function CreateTaskModal({ projectId, boards, onClose }) {
  const [title, setTitle] = useState("");
  const [boardId, setBoardId] = useState(boards[0]?._id);
  const [description, setDescription] = useState("");

  const [createTask] = useCreateTaskMutation();

  const handleSubmit = async () => {
    await createTask({
      title,
      description,
      boardId,
      projectId
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white rounded p-6 w-96">
        <h2 className="text-xl font-bold mb-4">Create Task</h2>

        <label className="text-sm">Title</label>
        <input
          className="w-full border p-2 rounded mb-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label className="text-sm">Description</label>
        <textarea
          className="w-full border p-2 rounded mb-3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label className="text-sm">Board</label>
        <select
          className="w-full border p-2 rounded mb-4"
          value={boardId}
          onChange={(e) => setBoardId(e.target.value)}
        >
          {boards.map((b) => (
            <option key={b._id} value={b._id}>
              {b.name}
            </option>
          ))}
        </select>

        <div className="flex justify-end space-x-2">
          <button className="px-3 py-2 bg-gray-300 rounded" onClick={onClose}>
            Cancel
          </button>

          <button
            className="px-4 py-2 bg-blue-600 text-white rounded"
            onClick={handleSubmit}
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}
