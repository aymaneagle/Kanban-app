const router = require('express').Router();

router.use('/auth', require('./authRoutes'));
router.use('/projects', require('./projectRoutes'));
router.use('/boards', require('./boardRoutes'));
router.use('/tasks', require('./taskRoutes'));

module.exports = router;
