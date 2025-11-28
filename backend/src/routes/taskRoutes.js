const router = require('express').Router();
const taskController = require('../controllers/taskController');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

router.put("/move", auth, taskController.moveTask);
router.post('/', auth, role(['admin', 'member']), taskController.createTask);
router.put('/:id', auth, taskController.updateTask);
router.delete('/:id', auth, role(['admin']), taskController.deleteTask);




module.exports = router;
