import Student from '../models/student.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';


// Helper to generate JWT
const generateToken = (id) => {
    return jwt.sign(
        { id, role: "student" },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
};


// REGISTER STUDENT
export const registerStudent = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields required" });
        }

        const existingStudent = await Student.findOne({ email });
        if (existingStudent) {
            return res.status(400).json({ message: "Email already in use" });
        }

        const student = await Student.create({
            name,
            email,
            password,
            studentId: `STU-${Date.now()}`
        });

        res.status(201).json({
            message: "Student registered successfully",
            student: {
                id: student._id,
                name: student.name,
                email: student.email,
                studentId: student.studentId
            }
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// LOGIN STUDENT
export const loginStudent = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
    }

        const student = await Student.findOne({ email });
        if (!student) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, student.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // Generate token
        const token = generateToken(student._id);

        res.json({
            message: "Login successful",
            token,
            student: {
                id: student._id,
                name: student.name,
                email: student.email,
                studentId: student.studentId
            }
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET ALL STUDENTS
export const getStudents = async (req, res) => {
    try {
        const students = await Student.find().select("-password");

        res.status(200).json({
            count: students.length,
            students
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET SINGLE STUDENT BY ID
export const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id).select("-password");

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json(student);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};