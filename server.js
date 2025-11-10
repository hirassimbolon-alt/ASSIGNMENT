import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import booksRouter from './routes/books.js';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Books API up and running', time: new Date().toISOString() });
});

// Routes
app.use('/api/books', booksRouter);

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({ error: 'Not Found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('[ERROR]', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Books API listening on http://localhost:${PORT}`);
});
