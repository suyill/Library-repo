import express from "express";
import {
    registerStudent,
    loginStudent,
    getStudents,
    getStudentById
} from '../controllers/studentController.js';

const router = express.Router();

// Auth
router.post("/register", registerStudent);
router.post("/login", loginStudent);

router.get('/getAllStudents', getStudents);
router.get('/getSingleStudent/:id', getStudentById);

export default router;
