const Project = require('../models/Project');
const Board = require('../models/Board');
const User = require('../models/User');
const { getIO } = require('../socket');

/**
 * Create a new project.
 * - body: { name, description }
 * - req.user must exist (from auth middleware)
 */
exports.createProject = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ message: 'Project name is required' });

    const project = await Project.create({
      name,
      description: description || '',
      members: [req.user._id],
      createdBy: req.user._id
    });

    // Optionally create default boards (Todo, In-progress, Done)
    const todo = await Board.create({ name: 'Todo', project: project._id });
    const inProg = await Board.create({ name: 'In-progress', project: project._id });
    const done = await Board.create({ name: 'Done', project: project._id });

    project.boards = [todo._id, inProg._id, done._id];
    await project.save();

    // Emit socket event for new project (global broadcast)
    const io = getIO();
    if (io) io.emit('projectCreated', { projectId: project._id, name: project.name });

    // return populated project
    const populated = await Project.findById(project._id).populate('boards').populate('members', 'name email role');
    res.status(201).json(populated);
  } catch (err) {
    console.error('createProject error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

/**
 * Get all projects for which the user is a member (or all if admin).
 */
exports.getProjects = async (req, res) => {
  try {
    let projects;
    if (req.user.role === 'admin') {
      projects = await Project.find().populate('boards').populate('members', 'name email role');
    } else {
      projects = await Project.find({ members: req.user._id }).populate('boards').populate('members', 'name email role');
    }
    res.json(projects);
  } catch (err) {
    console.error('getProjects error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// exports.getProjects = async (req, res) => {
//   try {
//     const project = await Project.findById(req.params.id)
//       .populate({
//         path: "boards",
//         populate: {
//           path: "tasks",
//           populate: { path: "assignedTo", select: "name email" }
//         }
//       })
//       .populate("members", "name email role");

//     if (!project)
//       return res.status(404).json({ message: "Project not found" });

//     // Authorization
//     if (
//       req.user.role !== "admin" &&
//       !project.members.some(m => String(m._id) === String(req.user._id))
//     ) {
//       return res.status(403).json({ message: "Forbidden" });
//     }

//     res.json(project);
//   } catch (err) {
//     console.error("getProject error:", err);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };


/**
 * Get a single project by id (with boards and tasks populated).
 */
exports.getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate({
        path: 'boards',
        populate: { path: 'tasks' }
      })
      .populate('members', 'name email role');

    if (!project) return res.status(404).json({ message: 'Project not found' });

    // Authorization: ensure user is a member or admin
    if (req.user.role !== 'admin' && !project.members.some(m => String(m._id) === String(req.user._id))) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    res.json(project);
  } catch (err) {
    console.error('getProject error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

/**
 * Update project details (name, description, members).
 * Body may include members: [userId,...] to set members (only admin allowed in routes).
 */
exports.updateProject = async (req, res) => {
  try {
    const { name, description, members } = req.body;
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    // Only admin or project owner can update (route may further restrict)
    if (req.user.role !== 'admin' && String(project.createdBy) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    if (name) project.name = name;
    if (description !== undefined) project.description = description;

    if (Array.isArray(members)) {
      // validate members exist
      const validUsers = await User.find({ _id: { $in: members } }).select('_id');
      project.members = validUsers.map(u => u._id);
    }

    await project.save();
    const populated = await Project.findById(project._id).populate('boards').populate('members', 'name email role');
    res.json(populated);
  } catch (err) {
    console.error('updateProject error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

/**
 * Delete a project and its boards+tasks.
 */
exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    // Only admin or project owner can delete
    if (req.user.role !== 'admin' && String(project.createdBy) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    // Remove associated boards and tasks
    const boards = await Board.find({ project: project._id });
    for (const b of boards) {
      // remove tasks under this board
      await require('../models/Task').deleteMany({ board: b._id });
      await b.remove();
    }

    await project.remove();

    // Emit socket event
    const io = getIO();
    if (io) io.emit('projectDeleted', { projectId: req.params.id });

    res.json({ message: 'Project deleted' });
  } catch (err) {
    console.error('deleteProject error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};



