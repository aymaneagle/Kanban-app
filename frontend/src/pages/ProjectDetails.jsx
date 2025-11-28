import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useGetProjectQuery, useMoveTaskMutation } from "../api/api";
import BoardColumn from "../components/BoardColumn";
import CreateTaskModal from "../components/CreateTaskModal";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

export default function ProjectDetails() {
  const { id } = useParams();
  const { data: project, isLoading, isError } = useGetProjectQuery(id);
  const [openCreate, setOpenCreate] = useState(false);
  const [moveTask] = useMoveTaskMutation();

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Failed to load project</div>;

  // 1. Drag & Drop handler
  const handleDragEnd = async (result) => {
    const { source, destination, draggableId } = result;

    if (!destination) return; // dropped outside
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    try {
      await moveTask({
        taskId: draggableId,
        fromBoardId: source.droppableId,
        toBoardId: destination.droppableId,
        newIndex: destination.index
      });

      // Ideally RTK Query refetches or cache updates automatically
    } catch (err) {
      console.error("Move task failed:", err);
    }
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-2xl font-bold">{project?.name}</h1>
          <p className="text-gray-600">{project?.description}</p>
        </div>
        <button
          onClick={() => setOpenCreate(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700"
        >
          + Add Task
        </button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex space-x-4 overflow-x-auto pb-4">
          {project?.boards?.map((board, boardIndex) => (
            <Droppable key={board._id} droppableId={board._id}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="flex-shrink-0 w-80"
                >
                  <BoardColumn board={board} />
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>

      {openCreate && (
        <CreateTaskModal
          projectId={project._id}
          boards={project.boards}
          onClose={() => setOpenCreate(false)}
        />
      )}
    </div>
  );
}
