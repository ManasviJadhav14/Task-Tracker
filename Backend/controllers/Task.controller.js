import prisma from "../prismaClient.js";
import Asynchandler from "../utils/Asynchandler.js";
import ApiError from "../utils/ApiError.js";

// Create new task
export const createTask = Asynchandler(async (req, res) => {
  const { title, description, expertiseReq, helpfullnote, priority, dueDate } = req.body;

  if (!title || !description) {
    throw new ApiError(400, "Title and description are required");
  }

  let parsedDate = null;
  if (dueDate) {
    const tempDate = new Date(dueDate);
    if (!isNaN(tempDate.getTime())) parsedDate = tempDate;
  }

  const task = await prisma.task.create({
    data: {
      title,
      description,
      expertiseReq: expertiseReq || [],
      helpfullnote: helpfullnote || null,
      priority: priority || null,
      dueDate: parsedDate,
      createdBy: { connect: { id: req.user.id } }
    }
  });

  res.status(201).json({ success: true, data: task });
});

// Get all tasks for logged-in user
export const alltask = Asynchandler(async (req, res) => {
  const tasks = await prisma.task.findMany({
    where: { createdById: req.user.id },
    orderBy: { dueDate: 'asc' }
  });

  res.json({ success: true, data: tasks });
});

// Get single task by ID
export const getTask = Asynchandler(async (req, res) => {
  const { id } = req.params;

  const task = await prisma.task.findUnique({
    where: { id }
  });

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  res.json({ success: true, data: task });
});

// Update and Delete similar...



// Update a task
export const updateTask = Asynchandler(async (req, res) => {
  const { id } = req.params;

  if (!id.match(/^[0-9a-fA-F]{24}$/)) {
    throw new ApiError(400, "Invalid Task ID format");
  }

  const updated = await prisma.task.update({
    where: { id },
    data: req.body
  });

  res.json({ success: true, data: updated });
});

// Delete a task
export const deleteTask = Asynchandler(async (req, res) => {
  const { id } = req.params;

  if (!id.match(/^[0-9a-fA-F]{24}$/)) {
    throw new ApiError(400, "Invalid Task ID format");
  }

  await prisma.task.delete({ where: { id } });

  res.json({ success: true, message: "Task deleted successfully" });
});

// Get active tasks (status != COMPLETED)
export const activetask = Asynchandler(async (req, res) => {
  const tasks = await prisma.task.findMany({
    where: {
      createdById: req.user.id,
      status: { not: "COMPLETED" }
    }
  });
  res.json({ success: true, data: tasks });
});
