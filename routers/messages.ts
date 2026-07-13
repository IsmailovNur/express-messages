import express from "express";

const messagesRouter = express.Router();

messagesRouter.get("/", (req: express.Request, res: express.Response) => {
  res.send("all messages");
});

messagesRouter.get("/:id", (req: express.Request, res: express.Response) => {
  res.send("message id");
});

messagesRouter.post("/", (req: express.Request, res: express.Response) => {
  console.log(req.body);
  res.send(req.body);
})

export default messagesRouter;