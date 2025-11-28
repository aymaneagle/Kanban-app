const router = require('express').Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const projectController = require('../controllers/projectController');

router.post('/', auth, role(['admin','member']), projectController.createProject);
router.get('/', auth, projectController.getProjects);
router.get('/:id', auth, projectController.getProject);
router.put('/:id', auth, projectController.updateProject);
router.delete('/:id', auth, role(['admin']), projectController.deleteProject);

module.exports = router;
