import mongoose from "mongoose";

const borrowSchema = new mongoose.Schema({
    borrowedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: true
    },
    book: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Book',
        required: true
    },
    issuedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Staff',
        required: true
    },
    borrowedAt: {
        type: Date,
        default: Date.now        
    },
    returnDate: {
        type: Date
    },
    returnedAt: {
        type: Date,
        default: null
    },
    status: {
        type: String,
        enum: ['IN', 'OUT'],
        default: 'IN'
    }
}, { timestamps: true });

// To enforce a borrow per student
borrowSchema.index(
    { borrowedBy: 1, status: 1 },
    { unique: true, partialFilterExpression: { status: "OUT" } }
);

const Borrow = mongoose.model('Borrow', borrowSchema);

export default Borrow;