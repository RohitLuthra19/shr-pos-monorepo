import express, { Request, Response } from "express";

const app = express();
const port = process.env.PORT || 3001;

app.get("/ping", (_req: Request, res: Response) => {
  res.json({ message: "pong" });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
