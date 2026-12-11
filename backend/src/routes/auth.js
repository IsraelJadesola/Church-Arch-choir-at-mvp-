import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { pool } from '../db.js';
import { z } from 'zod';
import { requireAuth } from '../middleware/auth.js';
import crypto from 'crypto';
import nodemailer from 'nodemailer';

const router = express.Router();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const registerSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    voicePart: z.enum(['Soprano', 'Alto', 'Tenor', 'Bass'])
});

router.post('/register', async (req, res) => {
    try {
        const data = registerSchema.parse(req.body);

        const userExists = await pool.query('SELECT * FROM users WHERE email = $1', [data.email]);
        const existingUser = userExists.rows[0];

        if (existingUser && existingUser.email_verified) {
            return res.status(400).json({ error: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const password_hash = await bcrypt.hash(data.password, salt);

        const verifyToken = crypto.randomBytes(32).toString('hex');
        const verifyTokenHash = await bcrypt.hash(verifyToken, 10);
        const verifyExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);

        if (existingUser && !existingUser.email_verified) {
            await pool.query(
                `UPDATE users
                 SET name = $1, password_hash = $2, voice_part = $3, verification_token = $4, verification_token_expires = $5
                 WHERE email = $6`,
                [data.name, password_hash, data.voicePart, verifyTokenHash, verifyExpires, data.email]
            );
        } else {
            await pool.query(
                `INSERT INTO users (name, email, password_hash, role, voice_part, active, email_verified, verification_token, verification_token_expires)
                 VALUES ($1, $2, $3, 'member', $4, false, false, $5, $6)`,
                [data.name, data.email, password_hash, data.voicePart, verifyTokenHash, verifyExpires]
            );
        }

        const verifyUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/verify-email/${verifyToken}?email=${encodeURIComponent(data.email)}`;

        await transporter.sendMail({
            from: `"Choir App" <${process.env.EMAIL_USER}>`,
            to: data.email,
            subject: 'Choir App - Verify Your Email',
            text: `Welcome to Choir App, ${data.name}!\n\nVerify your email address before Director approval by opening this link (valid for 24 hours):\n${verifyUrl}`,
            html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111827;">
            <h2>Welcome to Choir App, ${data.name}!</h2>
            <p>Please verify your email address so your registration can be sent to the Director for approval.</p>
            <p><a href="${verifyUrl}" style="display:inline-block;padding:10px 18px;background:#0B132B;color:#F59E0B;text-decoration:none;border-radius:8px;font-weight:bold;">Verify Email Address</a></p>
            <p style="font-size: 13px; color: #4b5563;">If the button does not work, copy and paste this link into your browser:<br>${verifyUrl}</p>
            <p style="font-size: 13px; color: #4b5563;">This link expires in 24 hours.</p>
        </div>
    `
        });

        res.status(201).json({
            message: 'Registration successful! Please check your email to verify your account before Director approval.'
        });
    } catch (err) {
        if (err instanceof z.ZodError) {
            return res.status(400).json({ error: err.errors[0].message });
        }
        console.error('Registration error:', err);
        res.status(500).json({ error: err.message || 'Server error during registration' });
    }
});

router.post('/verify-email', async (req, res) => {
    const { email, token } = req.body;
    try {
        if (!email || !token) {
            return res.status(400).json({ error: 'Invalid verification link' });
        }

        const result = await pool.query(
            'SELECT * FROM users WHERE email = $1 AND verification_token_expires > NOW()',
            [email]
        );

        if (result.rows.length === 0) {
            return res.status(400).json({ error: 'Verification link is invalid or has expired' });
        }

        const dbUser = result.rows[0];
        if (dbUser.email_verified) {
            return res.json({ message: 'Email is already verified. Waiting for Director approval.' });
        }

        const isValid = await bcrypt.compare(token, dbUser.verification_token);
        if (!isValid) {
            return res.status(400).json({ error: 'Invalid verification token' });
        }

        await pool.query(
            'UPDATE users SET email_verified = true, verification_token = NULL, verification_token_expires = NULL WHERE email = $1',
            [email]
        );

        res.json({
            message: 'Email verified! Your profile has been sent to the Director for approval.'
        });
    } catch (err) {
        console.error('Verify email error:', err);
        res.status(500).json({ error: 'Server error verifying email' });
    }
});

const loginSchema = z.object({
    email: z.string().email("Invalid email"),
    password: z.string().min(1, "Password is required")
});

router.post('/login', async (req, res) => {
    try {
        const data = loginSchema.parse(req.body);

        const result = await pool.query('SELECT * FROM users WHERE email = $1', [data.email]);
        if (result.rows.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const dbUser = result.rows[0];
        const validPassword = await bcrypt.compare(data.password, dbUser.password_hash);
        if (!validPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        if (!dbUser.email_verified) {
            return res.status(403).json({ error: 'Please verify your email address first. Check your inbox for the verification link.' });
        }

        if (!dbUser.active) {
            return res.status(403).json({ error: 'Your account is pending Director approval.' });
        }

        const user = {
            id: dbUser.id,
            name: dbUser.name,
            email: dbUser.email,
            role: dbUser.role,
            voicePart: dbUser.voice_part,
            active: dbUser.active
        };

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.json({ user, token });
    } catch (err) {
        if (err instanceof z.ZodError) {
            return res.status(400).json({ error: err.errors[0].message });
        }
        console.error('Login error:', err);
        res.status(500).json({ error: 'Server error during login' });
    }
});

router.get('/me', requireAuth, async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM users WHERE id = $1', [req.user.id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        const dbUser = result.rows[0];

        if (!dbUser.email_verified || !dbUser.active) {
            return res.status(403).json({ error: 'Your account is pending Director approval.' });
        }

        const user = {
            id: dbUser.id,
            name: dbUser.name,
            email: dbUser.email,
            role: dbUser.role,
            voicePart: dbUser.voice_part,
            active: dbUser.active
        };

        res.json({ user });
    } catch (err) {
        console.error('Auth check error:', err);
        res.status(500).json({ error: 'Server error checking auth status' });
    }
});

router.post('/forgot-password', async (req, res) => {
    const { email } = req.body;
    try {
        const user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (user.rows.length === 0) {
            return res.status(404).json({ error: 'No account with that email exists' });
        }

        const resetToken = crypto.randomBytes(32).toString('hex');
        const tokenHash = await bcrypt.hash(resetToken, 10);
        const expireDate = new Date(Date.now() + 3600000);

        await pool.query(
            'UPDATE users SET reset_token = $1, reset_token_expires = $2 WHERE email = $3',
            [tokenHash, expireDate, email]
        );

        const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password/${resetToken}?email=${encodeURIComponent(email)}`;

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Choir App - Password Reset Request',
            html: `<p>You requested a password reset.</p>
                   <p>Click this <a href="${resetUrl}">link to reset your password</a>.</p>
                   <p>If you did not request this, please ignore this email.</p>`
        });

        res.json({ message: 'Password reset link sent to your email' });
    } catch (err) {
        console.error('Forgot password error:', err);
        res.status(500).json({ error: 'Error sending reset email' });
    }
});

router.post('/reset-password', async (req, res) => {
    const { email, token, newPassword } = req.body;
    try {
        const user = await pool.query(
            'SELECT * FROM users WHERE email = $1 AND reset_token_expires > NOW()',
            [email]
        );

        if (user.rows.length === 0) {
            return res.status(400).json({ error: 'Token is invalid or has expired' });
        }

        const isValid = await bcrypt.compare(token, user.rows[0].reset_token);
        if (!isValid) return res.status(400).json({ error: 'Invalid token' });

        const newPasswordHash = await bcrypt.hash(newPassword, 10);

        await pool.query(
            'UPDATE users SET password_hash = $1, reset_token = NULL, reset_token_expires = NULL WHERE email = $2',
            [newPasswordHash, email]
        );

        res.json({ message: 'Password reset successfully' });
    } catch (err) {
        console.error('Reset password error:', err);
        res.status(500).json({ error: 'Error resetting password' });
    }
});

export default router;

'somo gkcg khks xcgi'