import { Router } from "express";
import {
  createTask,
  alltask,
  getTask,
  updateTask,
  deleteTask,
  activetask
} from "../controllers/Task.controller.js";
import authverification from "../middleware/auth.middleware.js";

const router = Router();

router.use(authverification);

router.post("/createtask", createTask);
router.get("/alltasks", alltask);
router.get("/api/task/:id", getTask);
router.put("/task/:id", updateTask);
router.delete("/task/:id", deleteTask);
router.get("/activetasks", activetask);

export default router;
