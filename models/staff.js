import mongoose from "mongoose";
import bcrypt from 'bcrypt';

const staffSchema = new mongoose.Schema({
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
    staffId: {
        type: String,
        unique: true,
    },
    role: {
    type: String,
    enum: ['staff'],
    default: 'staff'
    }
}, { timestamps: true });

staffSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

const Staff = mongoose.model('Staff', staffSchema);

export default Staff;