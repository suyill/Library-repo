import express from "express";
import {
    registerAuthor,
    loginAuthor,
    getAllAuthors,
    getAuthorById,
    updateAuthorById,
    deleteAuthorById
} from '../controllers/authorController.js';

const router = express.Router();

// Auth
router.post("/register", registerAuthor);
router.post("/login", loginAuthor);

router.get('/getAllAuthors', getAllAuthors);
router.get('/getSingleAuthor/:id', getAuthorById);
router.put('/updateSingleAuthor/:id', updateAuthorById);
router.delete('/deleteSingleAuthor/:id', deleteAuthorById);

export default router;