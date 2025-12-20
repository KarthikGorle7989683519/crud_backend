import cors from "cors";
import express from "express";
import postRouter from "./postRouter.js";
import * as middlewares from "./middlewares.js";

const app = express();


app.use(cors());
app.use(express.json());
console.log("dfiugeugetg");
// app.use('/', (req, res) => {
//   res.send('Welcome to the Posts API');
// });
app.use('/posts', postRouter);

app.use(middlewares.notFound);
app.use(middlewares.errorHandler);

export default app;