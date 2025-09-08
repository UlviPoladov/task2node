const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log(`🔌 Yeni user qoşuldu: ${socket.id}`);

  socket.on("message", (data) => {
    console.log("📩 Mesaj gəldi:", data);

    io.emit("message", data);
  });

  socket.on("disconnect", () => {
    console.log(`❌ User çıxdı: ${socket.id}`);
  });
});

app.get("/", (req, res) => {
  res.send("Server is running...");
});

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
