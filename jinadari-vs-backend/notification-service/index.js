const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(cors());


const otpStore = new Map();


const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

app.post('/api/notify/send-otp', async (req, res) => {
    const { email } = req.body;
    
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    
    otpStore.set(email, otp);
    setTimeout(() => otpStore.delete(email), 5 * 60 * 1000);

    try {
        await transporter.sendMail({
            from: `"Jinadari Couture" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: 'Your Jinadari Verification Code',
            html: `
                <div style="font-family: Arial, sans-serif; padding: 30px; text-align: center; border: 2px solid #1A2332; max-width: 400px; margin: auto;">
                    <h2 style="color: #D4AF37; text-transform: uppercase;">Verify Your Email</h2>
                    <p style="color: #555;">Use the code below to complete your registration.</p>
                    <div style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #1A2332; margin: 20px 0;">${otp}</div>
                    <p style="font-size: 12px; color: #999;">This code expires in 5 minutes.</p>
                </div>
            `
        });
        res.status(200).json({ success: true, message: "OTP sent successfully!" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.post('/api/notify/verify-otp', (req, res) => {
    const { email, otp } = req.body;
    const storedOtp = otpStore.get(email);

    if (!storedOtp || storedOtp !== otp) {
        return res.status(400).json({ success: false, message: "Invalid or expired verification code!" });
    }

    otpStore.delete(email); 
    res.status(200).json({ success: true, message: "Email verified successfully!" });
});

app.post('/api/notify/welcome', async (req, res) => {
    const { to, customerName } = req.body;
    try {
        await transporter.sendMail({
            from: `"Jinadari Couture" <${process.env.EMAIL_USER}>`,
            to,
            subject: 'Welcome to Jinadari Couture! ✨',
            html: `
                <div style="font-family: Arial, sans-serif; padding: 30px; border: 2px solid #D4AF37; max-width: 500px; margin: auto; text-align: center;">
                    <h2 style="color: #1A2332; text-transform: uppercase;">Welcome, ${customerName}!</h2>
                    <p style="color: #555;">Your account has been successfully created. We are thrilled to have you.</p>
                    <p style="font-size: 18px; color: #D4AF37; font-weight: bold; margin: 20px 0;">Happy Shopping! 🛍️</p>
                    <p style="font-size: 12px; color: #999;">Make It Significant - Jinadari Couture</p>
                </div>
            `
        });
        res.status(200).json({ success: true, message: "Welcome email sent!" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.post('/api/notify/order-delivered', async (req, res) => {
    const { to, customerName, orderId } = req.body;
    try {
        await transporter.sendMail({
            from: `"Jinadari Couture" <${process.env.EMAIL_USER}>`,
            to,
            subject: `Your Order #${orderId} has been Delivered! 📦`,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 30px; border: 2px solid #1A2332; max-width: 500px; margin: auto;">
                    <h2 style="color: #4CAF50; text-align: center; text-transform: uppercase;">Package Delivered!</h2>
                    <p style="color: #333;">Hi <strong>${customerName}</strong>,</p>
                    <p style="color: #555;">Great news! Your order <b>#${orderId}</b> has been successfully delivered to your address.</p>
                    <p style="color: #555;">We hope you love your new items. Thank you for shopping with us!</p>
                </div>
            `
        });
        res.status(200).json({ success: true, message: "Delivery alert sent!" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

const PORT = process.env.PORT || 5004;
app.listen(PORT, () => {
    console.log(`Notification Service is running on port ${PORT}`);
});