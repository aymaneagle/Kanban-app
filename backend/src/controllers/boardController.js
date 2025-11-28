const Board = require('../models/Board');
const Project = require('../models/Project');

exports.createBoard = async (req, res) => {
    try {
        const { name, projectId } = req.body;
        const board = await Board.create({ name, project: projectId });
        const project = await Project.findById(projectId);
        project.boards.push(board._id);
        await project.save();
        res.status(201).json(board);
    } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getBoards = async (req, res) => {
    try {
        const { projectId } = req.params;
        const boards = await Board.find({ project: projectId }).populate('tasks');
        res.json(boards);
    } catch (err) { res.status(500).json({ message: err.message }); }
};
