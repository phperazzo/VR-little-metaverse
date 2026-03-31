import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });

  const PORT = 3000;

  // Store active participants
  const participants = new Map();

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("join", (data) => {
      participants.set(socket.id, { id: socket.id, ...data });
      io.emit("participants-list", Array.from(participants.values()));
    });

    socket.on("face-update", (data) => {
      // data: { x, y, size, name }
      const participant = participants.get(socket.id) || { id: socket.id };
      const updated = { ...participant, ...data };
      participants.set(socket.id, updated);
      socket.broadcast.emit("participant-moved", updated);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
      participants.delete(socket.id);
      io.emit("participant-left", socket.id);
    });
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
