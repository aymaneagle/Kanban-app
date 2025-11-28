const Task = require('../models/Task');
const Board = require('../models/Board');
const { getIO } = require('../socket');

exports.createTask = async (req, res) => {
  try {
    const { title, description, boardId, assignedTo } = req.body;

    // 1. Create task
    const task = await Task.create({
      title,
      description,
      board: boardId,
      assignedTo
    });

    // 2. Add task to board
    const board = await Board.findById(boardId);
    board.tasks.push(task._id);
    await board.save();

    // 3. Populate the task (very important for frontend)
    const populatedTask = await Task.findById(task._id)
      .populate("assignedTo", "name email");

    // 4. Emit via Socket.IO
    const io = getIO();
    io.to(`project:${board.project}`).emit("taskAdded", populatedTask);

    // 5. Send populated task to frontend
    res.status(201).json(populatedTask);

  } catch (err) {
    console.error("CreateTask error:", err);
    res.status(500).json({ message: err.message });
  }
};


exports.updateTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(task);
    } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found' });
        res.json({ message: 'Deleted' });
    } catch (err) { res.status(500).json({ message: err.message }); }
};


exports.moveTask = async (req, res) => {
  try {
    const { taskId, fromBoardId, toBoardId, newIndex } = req.body;

    // 1. Remove task from old board
    await Board.findByIdAndUpdate(fromBoardId, {
      $pull: { tasks: taskId }
    });

    // 2. Add task to new board at specific index
    const toBoard = await Board.findById(toBoardId);
    toBoard.tasks.splice(newIndex, 0, taskId);
    await toBoard.save();

    // 3. Update the task's board reference
    await Task.findByIdAndUpdate(taskId, {
      board: toBoardId
    });

    res.status(200).json({ message: "Task moved successfully" });
  } catch (err) {
    console.error("MoveTask error:", err);
    res.status(500).json({ message: err.message });
  }
};
