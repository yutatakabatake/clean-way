import express from 'express';
import cors from 'cors'
import cookieParser from "cookie-parser";
import userRouter from './routes/userRoutes.js';
import statsRouter from './routes/statsRoute.js';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use('/api', userRouter);
app.use('/api', statsRouter)

app.listen(port, () => {
    console.log("listening on port 3000")
});