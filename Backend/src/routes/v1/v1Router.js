import express from 'express';
import userRouter from './userRouter.js';
import todoRouter from './todoRouter.js';

const router = express.Router();

router.use("/user", userRouter);
router.use("/todo", todoRouter);

export default router;