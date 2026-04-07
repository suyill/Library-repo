import express from 'express';
import {
    borrowBook,
    returnBook
} from '../controllers/borrowController.js';
import { authMiddleware } from '../middlewares/auth.js';
import { roleMiddleware } from '../middlewares/role.js';

const router = express.Router();

// Borrow book → only students can access
router.post('/borrow', authMiddleware, roleMiddleware('student'), borrowBook);

// Return book → any logged-in user can access
router.patch('/return/:borrowId', authMiddleware, returnBook);

export default router;