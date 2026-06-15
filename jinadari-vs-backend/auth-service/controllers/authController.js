const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const { z } = require('zod');
const jwt = require('jsonwebtoken');

const prisma = new PrismaClient();

// 🛡️ Data Validation Schema
const registerSchema = z.object({
    firstName: z.string().min(2, "First name must be at least 2 characters"),
    lastName: z.string().min(2, "Last name must be at least 2 characters"),
    email: z.string().email("Invalid email format"),
    password: z.string().min(6, "Password must be at least 6 characters")
});

// 📝 User Register Function
const register = async (req, res) => {
    try {
        const validatedData = registerSchema.parse(req.body);
        const existingUser = await prisma.user.findUnique({
            where: { email: validatedData.email }
        });

        if (existingUser) {
            return res.status(400).json({ message: "Email is already registered!" });
        }

        const hashedPassword = await bcrypt.hash(validatedData.password, 10);

        const newUser = await prisma.user.create({
            data: {
                firstName: validatedData.firstName,
                lastName: validatedData.lastName,
                email: validatedData.email,
                password: hashedPassword
            }
        });

        res.status(201).json({
            message: "User registered successfully!",
            user: { id: newUser.id, firstName: newUser.firstName, email: newUser.email, role: newUser.role }
        });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ message: error.errors[0].message });
        }
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

//User Login Function
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await prisma.user.findUnique({ where: { email } });

        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign(
            { userId: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.status(200).json({
            message: "Login successful!",
            token,
            user: { id: user.id, firstName: user.firstName, email: user.email, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};


//profile data
const getProfile = async (req, res) => {
    try {
        const { email } = req.params;
        const user = await prisma.user.findUnique({
            where: { email: email },
            select: { 
                firstName: true, 
                lastName: true, 
                email: true, 
                role: true, 
                address: true 
            }
        });

        if (!user) return res.status(404).json({ message: "User not found!" });
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};


// update address
const updateAddress = async (req, res) => {
    try {
        const { email, address } = req.body;
        const updatedUser = await prisma.user.update({
            where: { email: email },
            data: { address: address }
        });

        res.status(200).json({ 
            message: "Address updated successfully!", 
            address: updatedUser.address 
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};


module.exports = { register, login, getProfile, updateAddress };