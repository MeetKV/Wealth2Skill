import { useState, useEffect } from "react";
import api from '../../services/api'
import { Link } from 'react-router-dom'
import { Play, Clock, CheckCircle, Award, MoreVertical } from 'lucide-react'
import './MyCourses.css'

const MyCourses = () => {
    const [filter, setFilter] = useState('all')

    const [myCourses, setMyCourses] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchMyCourses()
    }, [filter])

    const fetchMyCourses = async () => {
        try {
            setLoading(true)
            const params = {}
            if (filter !== 'all') params.status = filter

            const response = await api.get('/courses/my-courses', { params })
            if (response.data.success) {
                const mapped = response.data.courses.map(c => ({
                    ...c,
                    status: c.enrollment_status || 'in-progress',
                    progress: c.progress || 0,
                    totalLessons: 12,
                    completedLessons: Math.round((c.progress || 0) / 100 * 12),
                    lastAccessed: c.last_accessed ? new Date(c.last_accessed).toLocaleDateString() : 'Recently',
                    certificate: (c.enrollment_status || c.status) === 'completed'
                }))
                setMyCourses(mapped)
            }
        } catch (error) {
            console.error('Error fetching my courses:', error)
        } finally {
            setLoading(false)
        }
    }

    const filteredCourses = myCourses

    return (
        <div className="my-courses-page">
            <div className="page-header">
                <h1>My Courses</h1>
                <div className="filter-tabs">
                    <button
                        className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        All Courses
                    </button>
                    <button
                        className={`filter-tab ${filter === 'in-progress' ? 'active' : ''}`}
                        onClick={() => setFilter('in-progress')}
                    >
                        In Progress
                    </button>
                    <button
                        className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
                        onClick={() => setFilter('completed')}
                    >
                        Completed
                    </button>
                </div>
            </div>

            <div className="my-courses-list">
                {filteredCourses.map((course) => (
                    <div key={course.id} className="my-course-card">
                        <div className="course-image">
                            <span className="course-emoji">{course.image}</span>
                            {course.status === 'completed' && (
                                <div className="completed-badge">
                                    <CheckCircle size={16} />
                                </div>
                            )}
                        </div>
                        <div className="course-info">
                            <div className="course-header">
                                <div>
                                    <h3>{course.title}</h3>
                                    <p className="instructor">by {course.instructor}</p>
                                </div>
                                <button className="more-btn">
                                    <MoreVertical size={18} />
                                </button>
                            </div>
                            <div className="progress-section">
                                <div className="progress-info">
                                    <span>{course.completedLessons}/{course.totalLessons} lessons</span>
                                    <span>{course.progress}% complete</span>
                                </div>
                                <div className="progress-bar">
                                    <div
                                        className={`progress-fill ${course.status === 'completed' ? 'completed' : ''}`}
                                        style={{ width: `${course.progress}%` }}
                                    ></div>
                                </div>
                            </div>
                            <div className="course-footer">
                                <span className="last-accessed">
                                    <Clock size={14} />
                                    Last accessed {course.lastAccessed}
                                </span>
                                <div className="course-actions">
                                    {course.certificate && (
                                        <button className="action-btn certificate">
                                            <Award size={16} />
                                            View Certificate
                                        </button>
                                    )}
                                    <Link to={`/learn/course/${course.id}`} className="action-btn continue">
                                        <Play size={16} />
                                        {course.status === 'completed' ? 'Review' : 'Continue'}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MyCourses
