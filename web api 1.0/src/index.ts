import * as bodyParser from 'body-parser'; // Assuming you need body parsing
import express from 'express';
import sequelize from './db'; // Assuming your database connection is in src/db.ts
import config from './config/config';
import userRoutes from './routes/userRoutes';
import chatRoutes from './routes/chatRoutes';
import chatMessageRoutes from './routes/chatMessageRoutes';
import { authMiddleware } from './authMiddleware';
import { asyncHandler } from './utils/asyncHandler';
import { chatMessageInsert, chatMessageUpdate } from './controllers/chatMessageController';

const cors = require('cors');
const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }))
app.use(express.json()); // Example for parsing JSON request bodies
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true })); // For form data
app.use(asyncHandler(authMiddleware));

// Your API routes go here
app.use('/api/users', userRoutes)
app.use('/api/chats', chatRoutes)
app.use('/api/chatMessages', chatMessageRoutes)
app.use('/content', express.static('content'));
app.get('/api/', (req, res) => {

  res.json('Hello from your Node.js and TypeScript API!');
});
// (Optional) Error handling middleware
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack); // Log error for debugging
  res.status(500).json({ message: 'Internal Server Error' });
});

/////
// socket io
const { Server } = require("socket.io");
const http = require("http");
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Allow any origin. In production, restrict this.
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket: { id: any; on: (arg0: string, arg1: { (chatId: any): void; (data: any): void; }) => void; join: (arg0: any) => void; }) => {
  console.log("✅ Socket connected:", socket.id);

  // Join room (e.g., for a user or chat room)
  socket.on("join_chat", (chatId) => {
    socket.join(chatId);
    console.log(`🔐 Socket ${socket.id} joined room: ${chatId}`);
  });


  socket.on("send_message", async (data) => {
    var rec = await chatMessageInsert(data)
    io.to(data.chatId).emit("receive_message", rec);
    console.log(`💭 message from ${data.chatId} says: ${data.message}`);
  });

   socket.on("edit_message", async (data) => {
    var rec = await chatMessageUpdate(data)
    io.to(data.chatId).emit("update_edited_message", rec);
  });

  socket.on("is_typing", async (data) => {
    io.to(data.chatId).emit("show_typing", data);
  });

  socket.on("is_not_typing", async (data) => {
    io.to(data.chatId).emit("show_not_typing", data);
  });
});
////

server.listen(config.server.port, () => {
  console.log(`Server listening on port ${config.server.port}`);
  sequelize.sync({ force: false, alter: false })
    .then(() => console.log('Database connection established'))
    .catch((error: Error) => console.error('Error connecting to database:', error));
});



