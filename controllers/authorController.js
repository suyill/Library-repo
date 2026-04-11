import Author from "../models/author.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


// Helper to generate JWT
const generateToken = (id) => {
    return jwt.sign(
        { id, role: "author" },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
};

 
// REGISTER AUTHOR
export const registerAuthor = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if ( !name || !email || !password ) {
            return res.status(400).json({ message: 'All field required' });
        }

        const existingAuthor = await Author.findOne({ email });
        if (existingAuthor) {
            return res.status(400).json({ message: "Email already in use" });
        }

        const author = await Author.create({
            name,
            email,
            password
        });
        
        res.status(201).json({
            message: "Author registered successfully",
            author: {
                id: author._id,
                name: author.name,
                email: author.email
            }
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// LOGIN AUTHOR
export const loginAuthor = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const author = await Author.findOne({ email });
        if (!author) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, author.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = generateToken(author._id);

        res.status(200).json({
            message: "Login successful",
            token,
            author: {
                id: author._id,
                name: author.name,
                email: author.email
            }
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET ALL AUTHORS
export const getAllAuthors = async (req, res) => {
    try {
        const authors = await Author.find().select("-password");

        res.status(200).json({
            count: authors.length,
            authors
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET SINGLE AUTHOR
export const getAuthorById = async (req, res) => {
    try {
        const author = await Author.findById(req.params.id).select("-password");

        if (!author) {
            return res.status(404).json({ message: "Author not found" });
        }

        res.status(200).json(author);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// UPDATE AUTHOR
export const updateAuthorById = async (req, res) => {
    try {
        const updatedAuthor = await Author.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        ).select("-password");

        if (!updatedAuthor) {
            return res.status(404).json({ message: "Author not found" });
        }

        res.status(200).json({
            message: "Author updated successfully",
            author: updatedAuthor
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// DELETE AUTHOR
export const deleteAuthorById = async (req, res) => {
    try {
        const author = await Author.findByIdAndDelete(req.params.id);

        if (!author) {
            return res.status(404).json({ message: "Author not found" });
        }

        res.status(200).json({
            message: "Author deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};