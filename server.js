import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { connectDB } from './db.js';
import projectRoutes from './routes/projectRoutes.js';
import blogRoutes from './routes/blogRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import authRoutes from './routes/authRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(cors({
  origin: '*',
  credentials: false,
}));
app.use(express.json({ limit: '10kb' }));
app.use(morgan('dev'));

app.use('/api/auth',     authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/blogs',    blogRoutes);
app.use('/api/contact',  contactRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'API is alive' });
});

app.use(errorHandler);

connectDB().then(() => {
  app.listen(process.env.PORT || 3000);
});