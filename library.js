import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';


// Routes
import staffRoutes from './routes/staffRoutes.js';
import authorRoutes from './routes/authorRoutes.js';
import bookRoutes from './routes/bookRoutes.js';
import borrowRoutes from './routes/borrowRoutes.js';
import studentRoutes from './routes/studentRoutes.js'; 

// Middleware
import { errorMiddleware } from './middlewares/error.js';

dotenv.config();

const app = express();

// Body parser
app.use(express.json());

// Connect Database
connectDB();


// Routes use
app.use('/api/staffs', staffRoutes);
app.use('/api/authors', authorRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/borrow', borrowRoutes);
app.use('/api/students', studentRoutes);

// Error Middleware
app.use(errorMiddleware);
//app.use(authMiddleware);

const PORT = process.env.PORT || 2222

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
});

