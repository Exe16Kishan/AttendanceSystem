import express from "express";
import { createServer } from "http";
import mongoose from "mongoose";
import { WebSocketServer } from "ws";

const app = express();
const server = createServer(app); 
const wss = new WebSocketServer({ server });

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/test')
  .then(() => console.log('Connected!'));

app.get("/", (req, res) => {
    const data = {
        name : "kishan"
    }
  res.json({ msg: "hello there" });
});

wss.on("connection", (ws) => {
  console.log("hello from ws");

  ws.on("message", (msg) => {
    ws.send(`Server got: ${msg}`);
  });
});

server.listen(3000, () => {
  console.log("http://localhost:3000");
});
