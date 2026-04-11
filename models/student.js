import mongoose from "mongoose";
import bcrypt from 'bcrypt';

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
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
    studentId: {
        type: String,
        unique: true
    },
    role: {
    type: String,
    enum: ['student'],
    default: 'student'
    }
}, { timestamps: true });

studentSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

const Student = mongoose.model('Student', studentSchema);

export default Student;