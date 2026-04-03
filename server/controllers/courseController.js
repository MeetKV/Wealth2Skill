const db = require('../config/db')

// Get all courses
exports.getAllCourses = async (req, res) => {
    try {
        const { category, search } = req.query

        let query = 'SELECT * FROM courses'
        const params = []
        const conditions = []

        if (category && category !== 'all') {
            conditions.push('category = ?')
            params.push(category)
        }

        if (search) {
            conditions.push('title LIKE ?')
            params.push(`%${search}%`)
        }

        if (conditions.length > 0) {
            query += ' WHERE ' + conditions.join(' AND ')
        }

        const [courses] = await db.query(query, params)

        res.json({
            success: true,
            courses
        })
    } catch (error) {
        console.error('Get courses error:', error)
        res.status(500).json({
            success: false,
            message: 'Failed to fetch courses'
        })
    }
}

// Get course details
exports.getCourseDetail = async (req, res) => {
    try {
        const { id } = req.params
        const userId = req.user ? req.user.id : null

        const [courses] = await db.query('SELECT * FROM courses WHERE id = ?', [id])

        if (courses.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            })
        }

        const course = courses[0]

        // Check if user enrolled
        let isEnrolled = false
        if (userId) {
            const [enrollment] = await db.query(
                'SELECT * FROM enrollments WHERE user_id = ? AND course_id = ?',
                [userId, id]
            )
            isEnrolled = enrollment.length > 0
        }

        res.json({
            success: true,
            course: {
                ...course,
                isEnrolled
            }
        })
    } catch (error) {
        console.error('Get course detail error:', error)
        res.status(500).json({
            success: false,
            message: 'Failed to fetch course details'
        })
    }
}

// Enroll in course
exports.enrollCourse = async (req, res) => {
    try {
        const { id } = req.params
        const userId = req.user.id

        // Check if already enrolled
        const [existing] = await db.query(
            'SELECT * FROM enrollments WHERE user_id = ? AND course_id = ?',
            [userId, id]
        )

        if (existing.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Already enrolled in this course'
            })
        }

        await db.query(
            'INSERT INTO enrollments (user_id, course_id) VALUES (?, ?)',
            [userId, id]
        )

        // Increment student count
        await db.query(
            'UPDATE courses SET students = students + 1 WHERE id = ?',
            [id]
        )

        res.json({
            success: true,
            message: 'Successfully enrolled in course'
        })
    } catch (error) {
        console.error('Enroll error:', error)
        res.status(500).json({
            success: false,
            message: 'Enrollment failed'
        })
    }
}

// Get my enrolled courses
exports.getMyCourses = async (req, res) => {
    try {
        const userId = req.user.id
        const { status } = req.query

        let query = `
            SELECT c.*, e.progress, e.status as enrollment_status, e.last_accessed 
            FROM courses c 
            JOIN enrollments e ON c.id = e.course_id 
            WHERE e.user_id = ?
        `
        const params = [userId]

        if (status && status !== 'all') {
            query += ' AND e.status = ?'
            params.push(status)
        }

        const [courses] = await db.query(query, params)

        res.json({
            success: true,
            courses
        })
    } catch (error) {
        console.error('Get my courses error:', error)
        res.status(500).json({
            success: false,
            message: 'Failed to fetch enrolled courses'
        })
    }
}
