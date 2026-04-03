const db = require('../config/db')

// Get dashboard statistics
exports.getStats = async (req, res) => {
    try {
        const userId = req.user.id

        // Get user's enrolled courses count
        const [enrolledCourses] = await db.query(
            'SELECT COUNT(*) as count FROM enrollments WHERE user_id = ?',
            [userId]
        )

        // Get user's completed courses count
        const [completedCourses] = await db.query(
            'SELECT COUNT(*) as count FROM enrollments WHERE user_id = ? AND status = ?',
            [userId, 'completed']
        )

        // Get user's completed jobs count
        const [completedJobs] = await db.query(
            'SELECT COUNT(*) as count FROM job_applications WHERE user_id = ? AND status = ?',
            [userId, 'completed']
        )

        // Get learning streak (days with enrollment activity in last 30 days)
        let learningStreak = 0
        try {
            const [streak] = await db.query(
                `SELECT COUNT(DISTINCT DATE(last_accessed)) as streak 
                 FROM enrollments 
                 WHERE user_id = ? 
                 AND last_accessed >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)`,
                [userId]
            )
            learningStreak = streak[0]?.streak || 0
        } catch (e) {
            // last_accessed column may not exist, ignore
        }

        res.json({
            success: true,
            stats: {
                coursesEnrolled: enrolledCourses[0]?.count || 0,
                coursesCompleted: completedCourses[0]?.count || 0,
                totalEarnings: 0,
                learningStreak,
                jobsCompleted: completedJobs[0]?.count || 0,
                portfolioValue: 0
            }
        })
    } catch (error) {
        console.error('Dashboard stats error:', error)
        res.json({
            success: true,
            stats: {
                coursesEnrolled: 0,
                coursesCompleted: 0,
                totalEarnings: 0,
                learningStreak: 0,
                jobsCompleted: 0,
                portfolioValue: 0
            }
        })
    }
}

// Get user activity timeline
exports.getActivity = async (req, res) => {
    try {
        const userId = req.user.id
        const activities = []

        // Get enrollment activities
        try {
            const [enrollments] = await db.query(
                `SELECT e.*, c.title as course_title, c.image 
                 FROM enrollments e 
                 JOIN courses c ON e.course_id = c.id 
                 WHERE e.user_id = ? 
                 ORDER BY e.enrolled_at DESC 
                 LIMIT 10`,
                [userId]
            )
            enrollments.forEach(e => {
                activities.push({
                    id: `enrollment-${e.id}`,
                    type: 'course',
                    title: e.status === 'completed' 
                        ? `Completed ${e.course_title}` 
                        : `Enrolled in ${e.course_title}`,
                    subtitle: e.status === 'completed' ? 'Certificate earned' : `${e.progress}% progress`,
                    date: e.enrolled_at,
                    icon: 'GraduationCap',
                    color: 'primary'
                })
            })
        } catch (e) { /* table may not exist */ }

        // Get job application activities
        try {
            const [applications] = await db.query(
                `SELECT ja.*, j.title as job_title, j.budget 
                 FROM job_applications ja 
                 JOIN jobs j ON ja.job_id = j.id 
                 WHERE ja.user_id = ? 
                 ORDER BY ja.applied_at DESC 
                 LIMIT 10`,
                [userId]
            )
            applications.forEach(a => {
                activities.push({
                    id: `job-${a.id}`,
                    type: 'job',
                    title: a.status === 'completed' 
                        ? `Completed project: ${a.job_title}` 
                        : `Applied for ${a.job_title}`,
                    subtitle: a.status === 'completed' ? `Earned ₹${a.budget?.toLocaleString()}` : `Status: ${a.status}`,
                    date: a.applied_at,
                    icon: 'Briefcase',
                    color: 'secondary'
                })
            })
        } catch (e) { /* table may not exist */ }

        // Sort all activities by date descending
        activities.sort((a, b) => new Date(b.date) - new Date(a.date))

        res.json({
            success: true,
            activities: activities.slice(0, 15)
        })
    } catch (error) {
        console.error('Activity error:', error)
        res.json({ success: true, activities: [] })
    }
}

// Get analytics data
exports.getAnalytics = async (req, res) => {
    try {
        const userId = req.user.id

        // Courses completed count
        const [completed] = await db.query(
            'SELECT COUNT(*) as count FROM enrollments WHERE user_id = ? AND status = ?',
            [userId, 'completed']
        )

        // Jobs completed count
        const [jobsDone] = await db.query(
            'SELECT COUNT(*) as count FROM job_applications WHERE user_id = ? AND status = ?',
            [userId, 'completed']
        )

        // Skills from completed jobs
        let skills = []
        try {
            const [jobSkills] = await db.query(
                `SELECT j.skills_required FROM job_applications ja 
                 JOIN jobs j ON ja.job_id = j.id 
                 WHERE ja.user_id = ?`,
                [userId]
            )
            const skillMap = {}
            jobSkills.forEach(js => {
                if (js.skills_required) {
                    js.skills_required.split(',').forEach(s => {
                        const skill = s.trim()
                        skillMap[skill] = (skillMap[skill] || 0) + 1
                    })
                }
            })
            skills = Object.entries(skillMap).map(([name, count]) => ({ name, count }))
                .sort((a, b) => b.count - a.count).slice(0, 5)
        } catch (e) { /* ignore */ }

        res.json({
            success: true,
            analytics: {
                coursesCompleted: completed[0]?.count || 0,
                jobsCompleted: jobsDone[0]?.count || 0,
                skills
            }
        })
    } catch (error) {
        console.error('Analytics error:', error)
        res.json({ success: true, analytics: { coursesCompleted: 0, jobsCompleted: 0, skills: [] } })
    }
}
