const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { v4: uuidv4 } = require('uuid')
const nodemailer = require('nodemailer')
const db = require('../config/db')

// Generate OTP (6 digits)
const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString()
}

// Create email transporter
const createTransporter = () => {
    return nodemailer.createTransport({
        host: process.env.EMAIL_HOST || 'smtp.gmail.com',
        port: process.env.EMAIL_PORT || 587,
        secure: false,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    })
}

// Send OTP email
const sendOTPEmail = async (email, otp) => {
    // If email not configured, just log the OTP
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.log(`\n========================================`)
        console.log(`OTP for ${email}: ${otp}`)
        console.log(`(Email not configured - using console output)`)
        console.log(`========================================\n`)
        return true
    }

    try {
        const transporter = createTransporter()
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Wealth2Skill - Verify Your Email',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #6366f1;">Welcome to Wealth2Skill!</h2>
                    <p>Your verification code is:</p>
                    <div style="background: #f3f4f6; padding: 20px; text-align: center; border-radius: 8px;">
                        <span style="font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #1f2937;">${otp}</span>
                    </div>
                    <p style="color: #6b7280; margin-top: 20px;">This code will expire in 10 minutes.</p>
                </div>
            `
        })
        return true
    } catch (error) {
        console.error('Email send error:', error.message)
        // Still log OTP if email fails
        console.log(`\n========================================`)
        console.log(`OTP for ${email}: ${otp}`)
        console.log(`(Email failed to send - check console)`)
        console.log(`========================================\n`)
        return true
    }
}

// Register new user
exports.register = async (req, res) => {
    try {
        const { name, email, phone, password, role } = req.body

        // Validate required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Name, email, and password are required'
            })
        }

        // Check if user already exists
        const [existingUsers] = await db.query(
            'SELECT id, is_verified FROM users WHERE email = ?',
            [email]
        )

        if (existingUsers.length > 0) {
            if (existingUsers[0].is_verified) {
                return res.status(400).json({
                    success: false,
                    message: 'Email already registered'
                })
            }
            // Delete unverified user to allow re-registration
            await db.query('DELETE FROM users WHERE id = ?', [existingUsers[0].id])
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12)

        // Insert user
        // Auto-verify users (OTP verification disabled for now)
        const [result] = await db.query(
            'INSERT INTO users (name, email, phone, password, role, is_verified) VALUES (?, ?, ?, ?, ?, true)',
            [name, email, phone || null, hashedPassword, role || 'user']
        )

        // OTP verification disabled - skip OTP generation
        // const otp = generateOTP()
        // const expiresAt = new Date(Date.now() + 10 * 60 * 1000)
        // await db.query('DELETE FROM otp_tokens WHERE email = ?', [email])
        // await db.query('INSERT INTO otp_tokens (email, otp, expires_at) VALUES (?, ?, ?)', [email, otp, expiresAt])
        // await sendOTPEmail(email, otp)

        res.status(201).json({
            success: true,
            message: 'Registration successful. You can now login.',
            data: { email }
        })
    } catch (error) {
        console.error('Register error:', error)
        res.status(500).json({
            success: false,
            message: 'Registration failed. Please try again.'
        })
    }
}

// Login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            })
        }

        // Find user
        const [users] = await db.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        )

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            })
        }

        const user = users[0]

        // Verification check disabled for now
        // if (!user.is_verified) {
        //     return res.status(401).json({
        //         success: false,
        //         message: 'Please verify your email first'
        //     })
        // }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            })
        }

        // Generate token
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        // Return user data (without password)
        const { password: _, ...userData } = user

        res.json({
            success: true,
            token,
            user: userData
        })
    } catch (error) {
        console.error('Login error:', error)
        // Log to file
        const fs = require('fs');
        const path = require('path');
        const logPath = path.join(__dirname, '../error.log');
        const logMessage = `${new Date().toISOString()} - Login Error: ${error.message}\nStack: ${error.stack}\n\n`;
        fs.appendFileSync(logPath, logMessage);

        res.status(500).json({
            success: false,
            message: 'Login failed. Please try again.'
        })
    }
}

// Verify OTP
exports.verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body

        if (!email || !otp) {
            return res.status(400).json({
                success: false,
                message: 'Email and OTP are required'
            })
        }

        // Find OTP
        const [otpRecords] = await db.query(
            'SELECT * FROM otp_tokens WHERE email = ? AND otp = ? AND expires_at > NOW()',
            [email, otp]
        )

        if (otpRecords.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid or expired OTP'
            })
        }

        // Update user as verified
        await db.query(
            'UPDATE users SET is_verified = true WHERE email = ?',
            [email]
        )

        // Delete OTP
        await db.query('DELETE FROM otp_tokens WHERE email = ?', [email])

        // Get user
        const [users] = await db.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        )

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            })
        }

        const user = users[0]

        // Generate token
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        // Return user data (without password)
        const { password: _, ...userData } = user

        res.json({
            success: true,
            token,
            user: userData
        })
    } catch (error) {
        console.error('Verify OTP error:', error)
        res.status(500).json({
            success: false,
            message: 'Verification failed. Please try again.'
        })
    }
}

// Get current user
exports.getMe = async (req, res) => {
    try {
        const [users] = await db.query(
            'SELECT id, name, email, phone, role, is_verified, created_at, updated_at FROM users WHERE id = ?',
            [req.user.id]
        )

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            })
        }

        res.json({
            success: true,
            user: users[0]
        })
    } catch (error) {
        console.error('Get me error:', error)
        res.status(500).json({
            success: false,
            message: 'Failed to get user data'
        })
    }
}

// Update profile
exports.updateProfile = async (req, res) => {
    try {
        const { name, phone } = req.body
        const userId = req.user.id

        const updates = []
        const values = []

        if (name) {
            updates.push('name = ?')
            values.push(name)
        }
        if (phone) {
            updates.push('phone = ?')
            values.push(phone)
        }

        if (updates.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No fields to update'
            })
        }

        values.push(userId)

        await db.query(
            `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
            values
        )

        // Get updated user
        const [users] = await db.query(
            'SELECT id, name, email, phone, role, is_verified, created_at, updated_at FROM users WHERE id = ?',
            [userId]
        )

        res.json({
            success: true,
            user: users[0]
        })
    } catch (error) {
        console.error('Update profile error:', error)
        res.status(500).json({
            success: false,
            message: 'Failed to update profile'
        })
    }
}
