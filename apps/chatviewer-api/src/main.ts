import userRouter from './user/userRouter';
import chatRouter from "./chat/chatRouter";
import db_initializer from './database/db_init';
import express from 'express';
import cors from "cors";

/**
 * Main function to start the server.
 */
async function main() {
  console.log('Initializing the database... ↻');
  await db_initializer();
  console.log('Database initialized ✓');

  const port = process.env.PORT || 8000;
  const app = express();

  app.use(cors({ exposedHeaders: ['auth-token', 'chat-token', 'Link'] }));
  app.use(express.json({limit: '50mb'}));

  // For https
  app.enable('trust proxy');

  app.use('/api/v2/users', userRouter);
  app.use('/api/v2/chats', chatRouter);

  app.get('/', (req, res) => {
    res.json({ message: "Hey, welcome to the API!" });
  });

  app.listen(port, () => {
    console.log(`Server started!, Click Below Link`);
    console.log(`http://localhost:${port}`);
  });
}

if (require.main === module) {
  main().then(() => {
    console.log('Start using the API!');
  });
}
