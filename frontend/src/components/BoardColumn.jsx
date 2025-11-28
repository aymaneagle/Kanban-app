import React from "react";
import TaskCard from "./TaskCard";
import { Draggable } from "react-beautiful-dnd";

export default function BoardColumn({ board }) {
  return (
    <div className="bg-gray-100 rounded-lg p-3 w-80 shadow-sm">
      <h2 className="font-bold text-lg mb-3">{board.name}</h2>

      <div className="space-y-2">
        {board.tasks?.length === 0 && (
          <div className="text-gray-400 text-sm">No tasks</div>
        )}

        {board.tasks?.map((task, index) => (
          <Draggable key={task._id} draggableId={task._id} index={index}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.draggableProps}
                {...provided.dragHandleProps}
              >
                <TaskCard task={task} />
              </div>
            )}
          </Draggable>
        ))}
      </div>
    </div>
  );
}
