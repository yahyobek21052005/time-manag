const fs = require("fs");
const path = require("path");
const taskFile = path.join(__dirname, "../data/task.json");

function createTask(req, res) {
  const { title } = req.body;
  if (!title) {
    res.status(400).json({ message: "Title is required." });
  }

  const tasks = JSON.parse(fs.readFileSync(taskFile, "utf-8"));
  const newTask = {
    id: tasks.length + 1,
    title,
    completed: false,
  };

  tasks.push(newTask);
  fs.writeFileSync(taskFile, JSON.stringify(tasks));

  return res.status(201).json({ newTask });
}

function getAllTasks(req, res) {
  const tasks = JSON.parse(fs.readFileSync(taskFile, "utf-8"));
  res.status(200).json({ tasks });
}

function updateTask(req, res) {
  const taskId = Number(req.params.id);
  const { title, completed } = req.body;

  const tasks = JSON.parse(fs.readFileSync(taskFile, "utf-8"));
  const findTask = tasks.find((task) => task.id === taskId);
  if (!findTask) {
    return res.status(400).json({ message: "No task is found." });
  }

  findTask.title = title;
  findTask.completed = completed;

  fs.writeFileSync(taskFile, JSON.stringify(tasks));

  return res
    .status(201)
    .json({ message: "Task updated", updatedTask: findTask });
}

function deleteTask(req, res) {
  const tasks = JSON.parse(fs.readFileSync(taskFile, "utf-8"));
  const index = tasks.findIndex((t) => t.id === req.params.id);
  if (index === -1) {
    return res.status(400).json({ message: "Task not found" });
  }
  tasks.splice(index, 1);
  fs.writeFileSync(taskFile, JSON.stringify(tasks));
  res.status(201).json({ message: "Task is deleted" });
}

module.exports = { createTask, getAllTasks, updateTask, deleteTask };
