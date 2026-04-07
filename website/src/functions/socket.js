import { io } from "socket.io-client";

const socket = io({
  path: "/faraway-game/socket.io",
  autoConnect: false,
});

export default socket;
