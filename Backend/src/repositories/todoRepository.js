import Todo from "../schemas/todoSchema.js";

export const createTodoRepository = async (todoObject) => {
    try {
        const newTodo = await Todo.create(todoObject);
        return newTodo;
    } catch (error) {
        console.log("Error in createTodoRepository: ", error);
        throw error;
    }
};

export const getTodosByUserRepository = async (userId) => {
    try {
        const todos = await Todo.find({ user: userId }).sort({ date: -1 });
        return todos;
    } catch (error) {
        console.log("Error in getTodosByUserRepository: ", error);
        throw error;
    }
};

export const updateTodoRepository = async (todoId, updateObject) => {
    try {
        const updatedTodo = await Todo.findByIdAndUpdate(todoId, updateObject, { new: true });
        return updatedTodo; 
    } catch (error) {
        console.log("Error in updateTodoRepository: ", error);
        throw error;
    }
};

export const deleteTodoRepository = async (todoId) => {
    try {
        const deletedTodo = await Todo.findByIdAndDelete(todoId);   
        return deletedTodo;
    } catch (error) {
        console.log("Error in deleteTodoRepository: ", error);
        throw error;
    }
};

export const getTodoByDateRepository = async (userId, date) => {
    try {
        const start = new Date(date);
        start.setHours(0, 0, 0, 0);
        
        const end = new Date(date);
        end.setHours(23, 59, 59, 999);

        const todos = await Todo.find({ 
            user: userId,
            date: { $gte: start.toISOString(), $lte: end.toISOString() }
        }).sort({ date: -1 });

        return todos;
    } catch (error) {
        console.log("Error in getTodoByDateRepository: ", error);
        throw error;
    }
};