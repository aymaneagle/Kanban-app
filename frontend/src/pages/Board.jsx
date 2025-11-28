import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useGetBoardsQuery, useUpdateTaskMutation } from '../api/api';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import BoardColumn from '../components/BoardColumn';
import TaskCard from '../components/TaskCard';
import { socket } from '../utils/socket';

export default function Board() {
  const { id: projectId } = useParams();
  const { data: boards } = useGetBoardsQuery(projectId);
  const [updateTask] = useUpdateTaskMutation();

  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    // emit task moved to backend for live sync
    socket.emit('taskMoved', { taskId: active.id, boardId: over.id, projectId });
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="flex space-x-4 overflow-x-auto">
        {boards?.map(board => (
          <SortableContext key={board._id} items={board.tasks || []} strategy={verticalListSortingStrategy}>
            <BoardColumn board={board}>
              {board.tasks?.map(task => <TaskCard key={task._id} task={task} />)}
            </BoardColumn>
          </SortableContext>
        ))}
      </div>
    </DndContext>
  );
}
