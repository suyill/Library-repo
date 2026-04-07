import Borrow from "../models/borrow.js";
import Book from "../models/book.js";

// Borrow Book
export const borrowBook = async (req, res) => {
    try {
        // Enforcing student access only
        if (req.user.role !== 'Student') {
            return res.status(403).json({
                message: 'Only Students can borrow books.'
            });
        }

        const { studentId, staffId, bookId, returnDate } = req.body;

        // To check if student already has a borrowed book
        const existingBorrow = await Borrow.findOne({
            borrowedBy: studentId,
            status: 'OUT'
        });

        if (existingBorrow) {
            return res.status(404).json({ message: 'Student already has a borrowed book. Return it first'});
        }

        // Check if book exists
        const book = await Book.findById(bookId);

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        if (!book.isAvailable) {
            return res.status(400).json({ message: 'Book already borrowed' });
        }

        const borrow = await Borrow.create({
            borrowedBy: req.user._id,
            book: bookId,
            status: 'OUT',
            issuedBy: staffId,
            returnDate
        });

        book.isAvailable = false;
        await book.save();

        // Populate for response
        const populatedBorrow = await Borrow.findById(borrow._id)
            .populate('borrowedBy')
            .populate('issuedBy')
            .populate({
                path: 'book',
                populate: { path: 'authors', model: 'Author'}
            });

        res.status(201).json({
            message: 'Book borrowed successfully',
            borrow: populatedBorrow
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Return Book
export const returnBook = async (req, res) => {
    try {
        const { borrowId } = req.params;

        const borrow = await Borrow.findById(borrowId);

        if (!borrow) {
            return res.status(404).json({ message: 'Borrow record not found' });
        }

        if (borrow.status === 'IN') {
            return res.status(400).json({ message: 'Book already returned' });
        }

        // Update borrow record
        borrow.status = 'IN';
        borrow.returnedAt = new Date();
        await borrow.save();
        
        // Make book available again
        const updatedBook = await Book.findByIdAndUpdate(
            borrow.book,
            { isAvailable: true },
            { returnDocument: 'after' }
        );

        if (!updatedBook) {
            return res.status(404).json({ message: 'Book not found'})
        };

        // Populate for response
        const populatedBorrow = await Borrow.findById(borrow._id)
            .populate('borrowedBy')
            .populate('issuedBy')
            .populate({
                path: 'book',
                populate: { path: 'authors', model: 'Author'}
            });

        res.json({
            message: 'Book returned successfully',
            borrow: populatedBorrow
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};