import { createTodoService, deleteTodoService, getTodoByDateService, getTodosByUserService, updateTodoService } from "../services/todoService.js";

export const createTodoController = async (req, res) => {
    try {
        const todoObject = req.body;
        todoObject.user = req.user.id;
        const newTodo = await createTodoService(todoObject);

        if(!newTodo) {
            return res.status(400).json({
                success: false,
                message: "Failed to create todo"
            });
        }

        return res.status(201).json({
            success: true,
            message: "Todo created successfully",
            data: newTodo
        });
    } catch (error) {
        console.log("Error in createTodoController: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const getTodosByUserController = async (req, res) => {
    try {
        const userId = req.user.id;
        const todos = await getTodosByUserService(userId);

        return res.status(200).json({
            success: true,
            message: "Todos fetched successfully",
            data: todos
        });
    } catch (error) {
        console.log("Error in getTodosByUserController: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const updateTodoController = async (req, res) => {
    try {
        const todoId = req.params.id;
        const updateObject = req.body;
        const updatedTodo = await updateTodoService(todoId, updateObject);

        if(!updatedTodo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Todo updated successfully",
            data: updatedTodo
        });
    } catch (error) {
        console.log("Error in updateTodoController: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const deleteTodoController = async (req, res) => {
    try {
        const todoId = req.params.id;
        const deletedTodo = await deleteTodoService(todoId);
        if(!deletedTodo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Todo deleted successfully",
            data: deletedTodo
        });
    } catch (error) {
        console.log("Error in deleteTodoController: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const getTodoByDateController = async (req, res) => {
    try {
        const userId = req.user.id;
        const date = req.body.date;
        const todos = await getTodoByDateService(userId, date);
        return res.status(200).json({
            success: true,
            message: "Todos fetched successfully",
            data: todos
        });
    } catch (error) {
        console.log("Error in getTodoByDateController: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};