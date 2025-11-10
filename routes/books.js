import { Router } from 'express';
import { body, param, validationResult } from 'express-validator';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

// In-memory "database"
const books = [
  { id: uuidv4(), title: 'Clean Code', author: 'Robert C. Martin', year: 2008 },
  { id: uuidv4(), title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', year: 2018 }
];

// Helper: validate and handle errors
function handleValidation(req, res, next) {
  const errs = validationResult(req);
  if (!errs.isEmpty()) {
    return res.status(400).json({ errors: errs.array() });
  }
  next();
}

// GET /api/books
router.get('/', (req, res) => {
  res.json({ count: books.length, data: books });
});

// GET /api/books/:id
router.get('/:id',
  param('id').isUUID().withMessage('id must be a valid UUID'),
  handleValidation,
  (req, res) => {
    const book = books.find(b => b.id === req.params.id);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  }
);

// POST /api/books
router.post('/',
  body('title').trim().notEmpty().withMessage('title is required'),
  body('author').trim().notEmpty().withMessage('author is required'),
  body('year').isInt({ min: 0 }).withMessage('year must be a positive integer'),
  handleValidation,
  (req, res) => {
    const { title, author, year } = req.body;
    const newBook = { id: uuidv4(), title, author, year: parseInt(year, 10) };
    books.push(newBook);
    res.status(201).json(newBook);
  }
);

// PUT /api/books/:id
router.put('/:id',
  param('id').isUUID().withMessage('id must be a valid UUID'),
  body('title').optional().trim().notEmpty().withMessage('title cannot be empty'),
  body('author').optional().trim().notEmpty().withMessage('author cannot be empty'),
  body('year').optional().isInt({ min: 0 }).withMessage('year must be a positive integer'),
  handleValidation,
  (req, res) => {
    const idx = books.findIndex(b => b.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Book not found' });
    const updated = { ...books[idx], ...req.body };
    if (updated.year) updated.year = parseInt(updated.year, 10);
    books[idx] = updated;
    res.json(updated);
  }
);

// DELETE /api/books/:id
router.delete('/:id',
  param('id').isUUID().withMessage('id must be a valid UUID'),
  handleValidation,
  (req, res) => {
    const idx = books.findIndex(b => b.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Book not found' });
    const removed = books.splice(idx, 1)[0];
    res.json({ message: 'Deleted', data: removed });
  }
);

export default router;
