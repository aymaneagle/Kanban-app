const router = require('express').Router();
const boardController = require('../controllers/boardController');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

router.post('/', auth, role(['admin', 'member']), boardController.createBoard);
router.get('/:projectId', auth, boardController.getBoards);

module.exports = router;
