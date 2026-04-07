import mongoose from "mongoose";


// create book
const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    isbn: {
        type: String,
        unique: true
    }, 
    authors: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Author"
    }],
    isAvailable:{
        type: Boolean,
        default: true
    }
},
{timestamps: true});

const Book = mongoose.model('Book', bookSchema);
export default Book;