import Staff from "../models/staff.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


// Helper to generate JWT
const generateToken = (id) => {
    return jwt.sign(
        { id, role: "staff" },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
};


// REGISTER STAFF
export const registerStaff = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if ( !name || !email || !password ) {
            return res.status(400).json({ message: 'All field required' });
        }

        // Check if staff already exists
        const existingStaff = await Staff.findOne({ email });
        if (existingStaff) {
            return res.status(400).json({ message: "Email already in use" });
        }

        // Create staff
        const staff = await Staff.create({
            name,
            email,
            password,
            staffId: `STAFF-${Date.now()}`
        });

        res.status(201).json({
            message: "Staff registered successfully",
            staff: {
                id: staff._id,
                name: staff.name,
                email: staff.email,
                staffId: staff.staffId
            }
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// LOGIN STAFF
export const loginStaff = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
    }

        // Find staff
        const staff = await Staff.findOne({ email });
        if (!staff) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, staff.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Generate token
        const token = generateToken(staff._id);

        res.status(200).json({
            message: "Login successful",
            token,
            staff: {
                id: staff._id,
                name: staff.name,
                email: staff.email
            }
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET ALL STAFFS
export const getAllStaffs = async (req, res) => {
    try {
        const staffs = await Staff.find().select("-password");

        res.status(200).json({
            count: staffs.length,
            staffs
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};