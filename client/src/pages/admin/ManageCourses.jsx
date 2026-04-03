import React, { useState, useEffect } from 'react'
import api from '../../services/api'
import {
    Search,
    Filter,
    Eye,
    BookOpen,
    Trash2
} from 'lucide-react'
import './ManageCourses.css'

const ManageCourses = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [courses, setCourses] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchCourses()
    }, [])

    const fetchCourses = async () => {
        try {
            const response = await api.get('/admin/courses')
            if (response.data.success) {
                setCourses(response.data.courses)
            }
        } catch (error) {
            console.error('Failed to fetch courses:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleDeleteCourse = async (courseId) => {
        if (!window.confirm('Are you sure you want to delete this course?')) return
        try {
            const response = await api.delete(`/admin/courses/${courseId}`)
            if (response.data.success) {
                setCourses(courses.filter(c => c.id !== courseId))
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to delete course')
        }
    }

    const filteredCourses = courses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
        return matchesSearch
    })

    return (
        <div className="manage-courses-page">
            <div className="page-header">
                <div className="header-title">
                    <h2>Course Management</h2>
                    <p>Review and manage educational content ({courses.length} courses)</p>
                </div>
            </div>

            <div className="controls-bar">
                <div className="search-box">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search courses or instructors..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="courses-table-container">
                {loading ? (
                    <div style={{ padding: '2rem', textAlign: 'center' }}>Loading courses...</div>
                ) : (
                    <table className="courses-table">
                        <thead>
                            <tr>
                                <th>Course</th>
                                <th>Instructor</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Enrollments</th>
                                <th>Created</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCourses.map(course => (
                                <tr key={course.id}>
                                    <td>
                                        <div className="course-cell">
                                            <div className="course-thumbnail">{course.image || '📚'}</div>
                                            <div className="course-info">
                                                <span className="course-title">{course.title}</span>
                                                <span className="course-price">⭐ {course.rating}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{course.instructor}</td>
                                    <td>
                                        <span className="category-badge">{course.category}</span>
                                    </td>
                                    <td>₹{course.price?.toLocaleString()}</td>
                                    <td>
                                        <div className="course-stats">
                                            <div className="stat-item" title="Enrollments">
                                                <BookOpen size={14} />
                                                <span>{course.enrollmentCount || 0}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{new Date(course.created_at).toLocaleDateString()}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button
                                                className="action-btn danger"
                                                title="Delete Course"
                                                onClick={() => handleDeleteCourse(course.id)}
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}

export default ManageCourses
