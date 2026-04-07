import express from 'express';
import {
    getAllStaffs,
    loginStaff,
    registerStaff
} from '../controllers/staffController.js';

const router = express.Router();

// Auth
router.post("/register", registerStaff);
router.post("/login", loginStaff);

router.get('/getStaffs', getAllStaffs);

export default router;