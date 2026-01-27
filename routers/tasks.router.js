const express = require("express");
const router = express.Router();

const {
  createTask,
  getAllTasks,
  updateTask,
  deleteTask,
} = require("../controllers/tasks.controller.js");
const { auth } = require("../middleware/auth.middleware.js");

router.post("/", auth, createTask);
router.get("/", auth, getAllTasks);
router.put("/:id", auth, updateTask);
router.delete("/:id", auth, deleteTask);

// toggle task completed status - POST /toggle  {taskId:1}
// findOne task - GET /:id

module.exports = router;
