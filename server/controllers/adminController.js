const db = require('../config/db')
const bcrypt = require('bcryptjs')


// Get admin dashboard stats
exports.getStats = async (req, res) => {
    try {
        const [userCount] = await db.query('SELECT COUNT(*) as count FROM users')
        const [courseCount] = await db.query('SELECT COUNT(*) as count FROM courses')
        const [jobCount] = await db.query('SELECT COUNT(*) as count FROM jobs')
        const [enrollmentCount] = await db.query('SELECT COUNT(*) as count FROM enrollments')
        const [applicationCount] = await db.query('SELECT COUNT(*) as count FROM job_applications')

        // Recent registrations (last 7 days)
        let recentUsers = 0
        try {
            const [recent] = await db.query(
                'SELECT COUNT(*) as count FROM users WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)'
            )
            recentUsers = recent[0]?.count || 0
        } catch (e) { /* ignore */ }

        res.json({
            success: true,
            stats: {
                totalUsers: userCount[0]?.count || 0,
                totalCourses: courseCount[0]?.count || 0,
                totalJobs: jobCount[0]?.count || 0,
                totalEnrollments: enrollmentCount[0]?.count || 0,
                totalApplications: applicationCount[0]?.count || 0,
                recentUsers
            }
        })
    } catch (error) {
        console.error('Admin stats error:', error)
        res.status(500).json({ success: false, message: 'Failed to fetch admin stats' })
    }
}

// ====== USERS ======

exports.getUsers = async (req, res) => {
    try {
        const [users] = await db.query(
            'SELECT id, name, email, phone, role, is_verified, created_at, updated_at FROM users ORDER BY created_at DESC'
        )
        res.json({ success: true, users })
    } catch (error) {
        console.error('Get users error:', error)
        res.status(500).json({ success: false, message: 'Failed to fetch users' })
    }
}

exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params
        const { role, is_verified } = req.body

        const updates = []
        const values = []

        if (role) { updates.push('role = ?'); values.push(role) }
        if (is_verified !== undefined) { updates.push('is_verified = ?'); values.push(is_verified) }

        if (updates.length === 0) {
            return res.status(400).json({ success: false, message: 'No fields to update' })
        }

        values.push(id)
        await db.query(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`, values)

        res.json({ success: true, message: 'User updated successfully' })
    } catch (error) {
        console.error('Update user error:', error)
        res.status(500).json({ success: false, message: 'Failed to update user' })
    }
}

exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params

        // Prevent deleting self
        if (parseInt(id) === req.user.id) {
            return res.status(400).json({ success: false, message: 'Cannot delete your own account' })
        }

        await db.query('DELETE FROM users WHERE id = ?', [id])
        res.json({ success: true, message: 'User deleted successfully' })
    } catch (error) {
        console.error('Delete user error:', error)
        res.status(500).json({ success: false, message: 'Failed to delete user' })
    }
}

exports.createUser = async (req, res) => {
    try {
        const { name, email, password, phone, role } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: 'Name, email and password are required' })
        }

        // Check if user already exists
        const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email])
        if (existing.length > 0) {
            return res.status(400).json({ success: false, message: 'Email already registered' })
        }

        const hashedPassword = await bcrypt.hash(password, 12)
        const [result] = await db.query(
            'INSERT INTO users (name, email, password, phone, role, is_verified) VALUES (?, ?, ?, ?, ?, true)',
            [name, email, hashedPassword, phone || null, role || 'user']
        )

        res.status(201).json({ 
            success: true, 
            message: 'User created successfully',
            user: {
                id: result.insertId,
                name,
                email,
                phone,
                role,
                is_verified: true,
                created_at: new Date()
            }
        })
    } catch (error) {
        console.error('Create user error:', error)
        res.status(500).json({ success: false, message: 'Failed to create user' })
    }
}

// ====== COURSES ======

exports.getCourses = async (req, res) => {
    try {
        const [courses] = await db.query('SELECT * FROM courses ORDER BY created_at DESC')

        // Attach enrollment count
        for (let course of courses) {
            const [enrollments] = await db.query(
                'SELECT COUNT(*) as count FROM enrollments WHERE course_id = ?', [course.id]
            )
            course.enrollmentCount = enrollments[0]?.count || 0
        }

        res.json({ success: true, courses })
    } catch (error) {
        console.error('Admin get courses error:', error)
        res.status(500).json({ success: false, message: 'Failed to fetch courses' })
    }
}

exports.createCourse = async (req, res) => {
    try {
        const { title, instructor, rating, duration, price, original_price, image, category, level, is_bestseller, is_new, description } = req.body

        if (!title || !instructor) {
            return res.status(400).json({ success: false, message: 'Title and instructor are required' })
        }

        const [result] = await db.query(
            'INSERT INTO courses (title, instructor, rating, duration, price, original_price, image, category, level, is_bestseller, is_new, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [title, instructor, rating || 4.5, duration || '10 hours', price || 0, original_price || 0, image || '📚', category || 'general', level || 'All Levels', is_bestseller || false, is_new || true, description || '']
        )

        res.status(201).json({ success: true, message: 'Course created successfully', courseId: result.insertId })
    } catch (error) {
        console.error('Create course error:', error)
        res.status(500).json({ success: false, message: 'Failed to create course' })
    }
}

exports.updateCourse = async (req, res) => {
    try {
        const { id } = req.params
        const fields = ['title', 'instructor', 'rating', 'duration', 'price', 'original_price', 'image', 'category', 'level', 'is_bestseller', 'is_new', 'description']

        const updates = []
        const values = []

        for (const field of fields) {
            if (req.body[field] !== undefined) {
                updates.push(`${field} = ?`)
                values.push(req.body[field])
            }
        }

        if (updates.length === 0) {
            return res.status(400).json({ success: false, message: 'No fields to update' })
        }

        values.push(id)
        await db.query(`UPDATE courses SET ${updates.join(', ')} WHERE id = ?`, values)

        res.json({ success: true, message: 'Course updated successfully' })
    } catch (error) {
        console.error('Update course error:', error)
        res.status(500).json({ success: false, message: 'Failed to update course' })
    }
}

exports.deleteCourse = async (req, res) => {
    try {
        const { id } = req.params
        await db.query('DELETE FROM courses WHERE id = ?', [id])
        res.json({ success: true, message: 'Course deleted successfully' })
    } catch (error) {
        console.error('Delete course error:', error)
        res.status(500).json({ success: false, message: 'Failed to delete course' })
    }
}

// ====== JOBS ======

exports.getJobs = async (req, res) => {
    try {
        const [jobs] = await db.query('SELECT * FROM jobs ORDER BY created_at DESC')

        for (let job of jobs) {
            const [applications] = await db.query(
                'SELECT COUNT(*) as count FROM job_applications WHERE job_id = ?', [job.id]
            )
            job.applicationCount = applications[0]?.count || 0
        }

        res.json({ success: true, jobs })
    } catch (error) {
        console.error('Admin get jobs error:', error)
        res.status(500).json({ success: false, message: 'Failed to fetch jobs' })
    }
}

exports.updateJob = async (req, res) => {
    try {
        const { id } = req.params
        const fields = ['title', 'client', 'budget', 'deadline', 'description', 'skills_required', 'type', 'difficulty', 'status']

        const updates = []
        const values = []

        for (const field of fields) {
            if (req.body[field] !== undefined) {
                updates.push(`${field} = ?`)
                values.push(req.body[field])
            }
        }

        if (updates.length === 0) {
            return res.status(400).json({ success: false, message: 'No fields to update' })
        }

        values.push(id)
        await db.query(`UPDATE jobs SET ${updates.join(', ')} WHERE id = ?`, values)

        res.json({ success: true, message: 'Job updated successfully' })
    } catch (error) {
        console.error('Update job error:', error)
        res.status(500).json({ success: false, message: 'Failed to update job' })
    }
}

exports.deleteJob = async (req, res) => {
    try {
        const { id } = req.params
        await db.query('DELETE FROM jobs WHERE id = ?', [id])
        res.json({ success: true, message: 'Job deleted successfully' })
    } catch (error) {
        console.error('Delete job error:', error)
        res.status(500).json({ success: false, message: 'Failed to delete job' })
    }
}
