import express from 'express';
import {
    createBook,
    getBooks,
    getBookById,
    updateBookById,
    deleteBookById
} from '../controllers/bookController.js';

const router = express.Router();

router.post('/createNewBook', createBook);
router.get('/getAllBooks', getBooks);
router.get('/getSingleBook/:id', getBookById);
router.put('/updateSingleBook/:id', updateBookById);
router.delete('/deleteSingleBook/:id', deleteBookById);

export default router;