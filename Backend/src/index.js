import express from 'express';
import { SERVER_PORT } from './configs/serverConfig.js';
import connectDB from './configs/dbConfig.js';
import appRouter from './routes/appRouter.js';
import cookieParser from 'cookie-parser';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.text());
app.use(cookieParser());

app.get("/ping", (req, res) => {
    return res.json({
        message: "Server is up and running"
    })
})

app.use("/api", appRouter);

app.listen(SERVER_PORT, () => {
    console.log(`Server is running on port ${SERVER_PORT}`);
    connectDB();
})