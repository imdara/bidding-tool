const { Server } = require("socket.io");
let io;

module.exports = function attachSocket(server) {
  io = new Server(server, { cors: { origin: "*" } });
  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);
    socket.on("disconnect", () =>
      console.log("Socket disconnected:", socket.id),
    );
  });
  return io;
};

module.exports.getIO = function () {
  if (!io) throw new Error("Socket.io not initialized");
  return io;
};
