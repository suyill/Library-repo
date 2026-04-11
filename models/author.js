import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

// Create schema
const authorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        unique: true,
        required: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    },
    bio: {
        type: String
    },
    role: {
    type: String,
    enum: ['author'],
    default: 'author'
    },
    books: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Book',
        }
    ]
}, {
    timestamps: true
});

authorSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Create model
const Author = mongoose.model('Author', authorSchema);

export default Author;