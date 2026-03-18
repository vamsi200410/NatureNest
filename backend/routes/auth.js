const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const db = require('../database');
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

// Configure Nodemailer
if (!process.env.BREVO_API_KEY) {
    console.error("CRITICAL WARNING: BREVO_API_KEY is not loaded from .env! Restart your server.");
} else {
    console.log("BREVO_API_KEY loaded successfully length:", process.env.BREVO_API_KEY.length);
}

const transporter = nodemailer.createTransport({
    host: 'smtp-relay.brevo.com',
    port: 587,
    auth: {
        // Brevo SMTP login is usually the email, replacing with user's actual email or a placeholder.
        user: "a2acd8001@smtp-brevo.com",
        pass: process.env.BREVO_API_KEY
    }
});

// Register User
router.post('/register', async (req, res) => {
    const { name, email, phone, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ success: false, message: 'Name, email, and password required' });

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        let role = 'user';
        if (email === 'admin@naturenestorganics.com') role = 'admin';

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        db.run(
            `INSERT INTO users (name, email, phone, password, role, is_verified, verification_otp) VALUES (?, ?, ?, ?, ?, 0, ?)`,
            [name, email, phone, hashedPassword, role, otp],
            function (err) {
                if (err) {
                    if (err.message.includes('UNIQUE')) {
                        return res.status(400).json({ success: false, message: 'Email already exists' });
                    }
                    return res.status(500).json({ success: false, message: 'Database error' });
                }

                // Send Email via Nodemailer
                const mailOptions = {
                    from: '"Naturenest Organics" <monishbeast022@gmail.com>',
                    to: email,
                    subject: 'Verify Your Email - Naturenest Organics',
                    text: `Welcome to Naturenest Organics! Your verification code is: ${otp}`
                };

                console.log(`[DEV] OTP for ${email} is ${otp}`); // Fallback for local testing

                transporter.sendMail(mailOptions, (error, info) => {
                    if (error) console.error('Error sending email:', error);
                    else console.log('Email sent:', info.response);
                });

                res.status(201).json({ success: true, message: 'Verification code sent to email', email });
            }
        );
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Verify OTP
router.post('/verify', (req, res) => {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ success: false, message: 'Email and OTP required' });

    db.get(`SELECT * FROM users WHERE email = ?`, [email], (err, user) => {
        if (err) return res.status(500).json({ success: false, message: 'Database error' });
        if (!user) return res.status(400).json({ success: false, message: 'User not found' });
        if (user.is_verified) return res.status(400).json({ success: false, message: 'User already verified' });
        if (user.verification_otp !== otp) return res.status(400).json({ success: false, message: 'Invalid OTP' });

        db.run(`UPDATE users SET is_verified = 1, verification_otp = NULL WHERE id = ?`, [user.id], function (err) {
            if (err) return res.status(500).json({ success: false, message: 'Database error' });

            const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
            res.json({ success: true, token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
        });
    });
});

// Login User
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, message: 'Email and password required' });

    db.get(`SELECT * FROM users WHERE email = ?`, [email], async (err, user) => {
        if (err) return res.status(500).json({ success: false, message: 'Database error' });
        if (!user) return res.status(400).json({ success: false, message: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ success: false, message: 'Invalid credentials' });

        if (!user.is_verified) {
            return res.status(403).json({ success: false, message: 'Please verify your email first', requiresVerification: true });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
        res.json({ success: true, token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    });
});

// OAuth Sync - called after Google/OAuth login to sync user into local DB
router.post('/oauth-sync', (req, res) => {
    const { name, email, provider } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email required' });

    const displayName = name || email.split('@')[0];

    // Insert user if they don't exist (email verified since OAuth provider verified it)
    db.run(
        `INSERT OR IGNORE INTO users (name, email, phone, password, role, is_verified) VALUES (?, ?, '', '', 'user', 1)`,
        [displayName, email],
        function (err) {
            if (err) return res.status(500).json({ success: false, message: 'Database error' });

            // Now fetch the user (either just inserted or already existing)
            db.get(`SELECT * FROM users WHERE email = ?`, [email], (err, user) => {
                if (err || !user) return res.status(500).json({ success: false, message: 'User lookup failed' });

                // If user existed before (email/password) ensure they are marked verified
                db.run(`UPDATE users SET is_verified = 1 WHERE id = ?`, [user.id]);

                const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
                res.json({ success: true, token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
            });
        }
    );
});

module.exports = router;
