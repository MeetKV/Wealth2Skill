const db = require('../config/db')

// Get all jobs
exports.getAllJobs = async (req, res) => {
    try {
        const { type, search } = req.query

        let query = 'SELECT * FROM jobs WHERE status = "open"'
        const params = []

        if (type && type !== 'all') {
            query += ' AND type = ?'
            params.push(type)
        }

        if (search) {
            query += ' AND (title LIKE ? OR skills_required LIKE ?)'
            params.push(`%${search}%`)
            params.push(`%${search}%`)
        }

        query += ' ORDER BY created_at DESC'

        const [jobs] = await db.query(query, params)

        res.json({
            success: true,
            jobs
        })
    } catch (error) {
        console.error('Get jobs error:', error)
        res.status(500).json({
            success: false,
            message: 'Failed to fetch jobs'
        })
    }
}

// Get job details
exports.getJobDetail = async (req, res) => {
    try {
        const { id } = req.params
        const userId = req.user ? req.user.id : null

        const [jobs] = await db.query('SELECT * FROM jobs WHERE id = ?', [id])

        if (jobs.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            })
        }

        const job = jobs[0]

        // Check if applied
        let hasApplied = false
        if (userId) {
            const [applications] = await db.query(
                'SELECT * FROM job_applications WHERE user_id = ? AND job_id = ?',
                [userId, id]
            )
            hasApplied = applications.length > 0
        }

        res.json({
            success: true,
            job: {
                ...job,
                hasApplied
            }
        })
    } catch (error) {
        console.error('Get job detail error:', error)
        res.status(500).json({
            success: false,
            message: 'Failed to fetch job details'
        })
    }
}

// Apply for a job
exports.applyJob = async (req, res) => {
    try {
        const { id } = req.params
        const userId = req.user.id

        // Check availability
        const [jobs] = await db.query('SELECT status FROM jobs WHERE id = ?', [id])
        if (jobs.length === 0 || jobs[0].status !== 'open') {
            return res.status(400).json({
                success: false,
                message: 'Job is not available'
            })
        }

        // Check existing application
        const [existing] = await db.query(
            'SELECT * FROM job_applications WHERE user_id = ? AND job_id = ?',
            [userId, id]
        )

        if (existing.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Already applied for this job'
            })
        }

        await db.query(
            'INSERT INTO job_applications (user_id, job_id, status) VALUES (?, ?, ?)',
            [userId, id, 'pending']
        )

        res.json({
            success: true,
            message: 'Application submitted successfully'
        })
    } catch (error) {
        console.error('Apply job error:', error)
        res.status(500).json({
            success: false,
            message: 'Failed to apply via API'
        })
    }
}

// Get my jobs
exports.getMyJobs = async (req, res) => {
    try {
        const userId = req.user.id
        const { status } = req.query

        let query = `
            SELECT j.*, ja.status as application_status, ja.applied_at 
            FROM jobs j 
            JOIN job_applications ja ON j.id = ja.job_id 
            WHERE ja.user_id = ?
        `
        const params = [userId]

        if (status && status !== 'all') {
            query += ' AND ja.status = ?'
            params.push(status)
        }

        query += ' ORDER BY ja.applied_at DESC'

        const [jobs] = await db.query(query, params)

        res.json({
            success: true,
            jobs
        })
    } catch (error) {
        console.error('Get my jobs error:', error)
        res.status(500).json({
            success: false,
            message: 'Failed to fetch your jobs'
        })
    }
}

// Create a new job
exports.createJob = async (req, res) => {
    try {
        const { title, description, skills, budgetType, budgetMin, budgetMax, duration, level } = req.body

        if (!title || !description || !budgetMin) {
            return res.status(400).json({
                success: false,
                message: 'Title, description, and budget are required'
            })
        }

        const budget = budgetMax ? (parseFloat(budgetMin) + parseFloat(budgetMax)) / 2 : parseFloat(budgetMin)
        const skillsStr = Array.isArray(skills) ? skills.join(',') : (skills || '')
        const difficultyMap = { entry: 'Beginner', intermediate: 'Intermediate', expert: 'Advanced' }
        const difficulty = difficultyMap[level] || 'Intermediate'

        const [result] = await db.query(
            'INSERT INTO jobs (title, client, budget, deadline, description, skills_required, type, difficulty) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [title, 'Self Posted', budget, duration || '2 weeks left', description, skillsStr, budgetType || 'fixed', difficulty]
        )

        res.status(201).json({
            success: true,
            message: 'Job posted successfully',
            jobId: result.insertId
        })
    } catch (error) {
        console.error('Create job error:', error)
        res.status(500).json({
            success: false,
            message: 'Failed to create job'
        })
    }
}
