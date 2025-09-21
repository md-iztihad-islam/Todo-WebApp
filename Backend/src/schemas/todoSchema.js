import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    title: {
        type: String,
    },
    description: {
        type: String,
    },
    completed: {
        type: Boolean,
        default: false,
    },
    date: {
        type: String,
        default: () => new Date().toISOString(),
    }
}, { timestamps: true });

const Todo = mongoose.model("Todo", todoSchema);

export default Todo;