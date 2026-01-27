const express = require("express");
const app = express();
const { PORT } = require("./config/config");

const dotenv = require("dotenv");
dotenv.config();

const taskRouter = require("./routers/tasks.router");
const userRouter = require("./routers/users.router");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/tasks", taskRouter);
app.use("/auth", userRouter);

app.listen(PORT, () => {
  console.log("Server is running on port " + PORT);
});
