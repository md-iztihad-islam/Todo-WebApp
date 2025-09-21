import { createTodoRepository, deleteTodoRepository, getTodoByDateRepository, getTodosByUserRepository, updateTodoRepository } from "../repositories/todoRepository.js";

export const createTodoService = async (todoObject) => {
    try {
        const newTodo = await createTodoRepository(todoObject);
        return newTodo;
    } catch (error) {
        console.log("Error in createTodoService: ", error);
        throw error;
    }
};

export const getTodosByUserService = async (userId) => {
    try {
        const todos = await getTodosByUserRepository(userId);
        return todos;
    } catch (error) {
        console.log("Error in getTodosByUserService: ", error);
        throw error;
    }
};

export const updateTodoService = async (todoId, updateObject) => {
    try {
        const updatedTodo = await updateTodoRepository(todoId, updateObject);
        return updatedTodo;
    } catch (error) {
        console.log("Error in updateTodoService: ", error);
        throw error;
    }
};

export const deleteTodoService = async (todoId) => {
    try {
        const deletedTodo = await deleteTodoRepository(todoId);
        return deletedTodo;
    } catch (error) {
        console.log("Error in deleteTodoService: ", error);
        throw error;
    }
};

export const getTodoByDateService = async (userId, date) => {
    try {
        const todos = await getTodoByDateRepository(userId, date);
        return todos;
    } catch (error) {
        console.log("Error in getTodoByDateService: ", error);
        throw error;
    }
};