const express = require('express');
const router = express.Router();
const { createTask,getTask } = require('../controller/task.js');
router.post('/', createTask);
router.get('/', getTask);
module.exports = router;