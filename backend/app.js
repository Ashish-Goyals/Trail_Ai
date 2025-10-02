import dotenv from 'dotenv';
dotenv.config ();
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import connectDB from './db/db.js';
import userRoutes from './routes/user.route.js';
import cookieParser from 'cookie-parser';
const app = express ();
const PORT = process.env.PORT || 3000;

app.use (morgan ('dev'));
app.use (
  cors ({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use (cookieParser ());
app.use (express.json ());
connectDB ();
app.use ('/api/users', userRoutes);

app.get ('/', (req, res) => {
  res.send ('Hello World!');
});

export default app;
