import express, { type Request, type Response } from "express";
import cors from "cors";

const app = express();

//middleware
app.use(cors());

app.get("/", (req: Request, res: Response) => {
  res.send("hello");
});

export default app;
