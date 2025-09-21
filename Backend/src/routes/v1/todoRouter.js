import express from 'express';
import isAuthenticate from '../../middleware/isAuthenticate.js';
import { createTodoController, deleteTodoController, getTodoByDateController, getTodosByUserController, updateTodoController } from '../../controllers/todoController.js';
import { validate } from '../../validators/zodValidator.js';
import { zodTodoSchema } from '../../validators/zodTodoSchema.js';

const router = express.Router();

router.post("/create", validate(zodTodoSchema), isAuthenticate, createTodoController);
router.get("/user", isAuthenticate, getTodosByUserController);
router.put("/update/:id", isAuthenticate, updateTodoController);
router.delete("/delete/:id", isAuthenticate, deleteTodoController);
router.get("/date", isAuthenticate, getTodoByDateController);

export default router;