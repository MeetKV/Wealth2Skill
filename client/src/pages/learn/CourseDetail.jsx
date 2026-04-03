import { useState, useEffect } from "react";
import api from '../../services/api'
import { useParams, Link } from 'react-router-dom'
import {
    Play,
    Clock,
    Users,
    Star,
    Award,
    CheckCircle,
    Lock,
    ChevronDown,
    ChevronUp,
    MessageCircle,
    Share2,
    Heart,
    BookOpen,
    BarChart2,
    Globe,
    FileText
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import './CourseDetail.css'

const CourseDetail = () => {
    const { id } = useParams()
    const { user } = useAuth()
    const [activeTab, setActiveTab] = useState('overview')
    const [expandedModules, setExpandedModules] = useState([0])
    const [course, setCourse] = useState(null)
    const [loading, setLoading] = useState(true)
    const [enrolling, setEnrolling] = useState(false)

    useEffect(() => {
        fetchCourseDetail()
    }, [id])

    const fetchCourseDetail = async () => {
        try {
            setLoading(true)
            const response = await api.get(`/courses/${id}`)

            if (response.data.success) {
                // Merge backend data with structure for UI compatibility
                const c = response.data.course;
                setCourse({
                    ...c,
                    subtitle: c.description?.substring(0, 100) + '...',
                    language: 'English',
                    lectures: 12,
                    lastUpdated: new Date(c.created_at).toLocaleDateString(),
                    totalRatings: Math.floor(c.students * 0.1) + 1,
                    originalPrice: c.original_price || c.price,
                    instructor: {
                        name: c.instructor,
                        title: 'Industry Expert',
                        avatar: '👨‍🏫',
                        rating: 4.8,
                        students: 15420,
                        courses: 12
                    },
                    whatYouLearn: [
                        'Master the fundamentals of the subject',
                        'Build real-world projects from scratch',
                        'Professional best practices and workflows'
                    ],
                    requirements: [
                        'Basic understanding of the topics',
                        'Consistent dedication to learning'
                    ],
                    modules: [
                        { id: 1, title: 'Introduction', lectures: 3, duration: '45m', lessons: [{ id: 1, title: 'Welcome', duration: '5:00', preview: true }] }
                    ]
                })
            }
        } catch (error) {
            console.error('Error fetching course:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleEnroll = async () => {
        if (!user) return // Should redirect to login

        try {
            setEnrolling(true)
            const response = await api.post(`/courses/${id}/enroll`)

            if (response.data.success) {
                // Refresh course data to update enrollment status
                fetchCourseDetail()
                alert('Successfully enrolled!')
            } else {
                alert(response.data.message)
            }
        } catch (error) {
            console.error('Enroll error:', error)
            alert(error.response?.data?.message || 'Enrollment failed')
        } finally {
            setEnrolling(false)
        }
    }

    const toggleModule = (index) => {
        if (expandedModules.includes(index)) {
            setExpandedModules(expandedModules.filter(i => i !== index))
        } else {
            setExpandedModules([...expandedModules, index])
        }
    }

    if (loading) return <div className="p-8 text-center">Loading...</div>
    if (!course) return <div className="p-8 text-center">Course not found</div>

    return (
        <div className="course-detail-page">
            {/* Hero Section */}
            <div className="course-hero">
                <div className="hero-content">
                    <div className="breadcrumb">
                        <Link to="/learn">Courses</Link>
                        <span>/</span>
                        <span>Programming</span>
                    </div>
                    <h1>{course.title}</h1>
                    <p className="course-subtitle">{course.subtitle}</p>

                    <div className="course-meta-row">
                        <div className="rating-badge">
                            <Star size={16} fill="#fbbf24" color="#fbbf24" />
                            <span className="rating-value">{course.rating}</span>
                            <span className="rating-count">({course.totalRatings.toLocaleString()} ratings)</span>
                        </div>
                        <span className="meta-divider">•</span>
                        <span><Users size={16} /> {course.students.toLocaleString()} students</span>
                    </div>

                    <div className="instructor-row">
                        <span>Created by </span>
                        <Link to="#instructor" className="instructor-link">{course.instructor.name}</Link>
                    </div>

                    <div className="course-info-row">
                        <span><Clock size={16} /> Last updated {course.lastUpdated}</span>
                        <span><Globe size={16} /> {course.language}</span>
                        <span><BarChart2 size={16} /> {course.level}</span>
                    </div>
                </div>

                <div className="hero-sidebar">
                    <div className="preview-card">
                        <div className="preview-image">
                            <span className="course-emoji-large">{course.image}</span>
                            <button className="preview-play">
                                <Play size={32} />
                                <span>Preview Course</span>
                            </button>
                        </div>
                        <div className="preview-content">
                            <div className="price-section">
                                <span className="current-price">₹{course.price.toLocaleString()}</span>
                                <span className="original-price">₹{course.originalPrice.toLocaleString()}</span>
                                <span className="discount">{Math.round((1 - course.price / course.originalPrice) * 100)}% off</span>
                            </div>
                            <div className="urgency-text">
                                <Clock size={16} />
                                <span>Sale ends in 2 days!</span>
                            </div>
                            {course.isEnrolled ? (
                                <button className="btn btn-success btn-lg w-full" disabled>Enrolled</button>
                            ) : (
                                <button
                                    className="btn btn-primary btn-lg w-full"
                                    onClick={handleEnroll}
                                    disabled={enrolling}
                                >
                                    {enrolling ? 'Enrolling...' : 'Enroll Now'}
                                </button>
                            )}
                            <button className="btn btn-secondary w-full">Add to Wishlist</button>
                            <p className="guarantee-text">30-day money-back guarantee</p>

                            <div className="course-includes">
                                <h4>This course includes:</h4>
                                <ul>
                                    <li><Clock size={16} /> {course.duration} on-demand video</li>
                                    <li><FileText size={16} /> {course.lectures} lectures</li>
                                    <li><BookOpen size={16} /> Downloadable resources</li>
                                    <li><Award size={16} /> Certificate of completion</li>
                                </ul>
                            </div>

                            <div className="share-section">
                                <button className="share-btn"><Share2 size={18} /> Share</button>
                                <button className="share-btn"><Heart size={18} /> Save</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="course-tabs">
                {['overview', 'curriculum', 'instructor', 'reviews'].map((tab) => (
                    <button
                        key={tab}
                        className={`tab ${activeTab === tab ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="tab-content">
                {activeTab === 'overview' && (
                    <div className="overview-tab">
                        <section className="what-you-learn">
                            <h2>What you'll learn</h2>
                            <div className="learn-grid">
                                {course.whatYouLearn.map((item, index) => (
                                    <div key={index} className="learn-item">
                                        <CheckCircle size={18} />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="requirements-section">
                            <h2>Requirements</h2>
                            <ul className="requirements-list">
                                {course.requirements.map((req, index) => (
                                    <li key={index}>{req}</li>
                                ))}
                            </ul>
                        </section>

                        <section className="description-section">
                            <h2>Description</h2>
                            <p>{course.description}</p>
                        </section>
                    </div>
                )}

                {activeTab === 'curriculum' && (
                    <div className="curriculum-tab">
                        <div className="curriculum-header">
                            <h2>Course Content</h2>
                            <div className="curriculum-stats">
                                <span>{course.modules.length} sections</span>
                                <span>•</span>
                                <span>{course.lectures} lectures</span>
                                <span>•</span>
                                <span>{course.duration} total length</span>
                            </div>
                        </div>

                        <div className="modules-list">
                            {course.modules.map((module, index) => (
                                <div key={module.id} className="module-item">
                                    <button
                                        className="module-header"
                                        onClick={() => toggleModule(index)}
                                    >
                                        <div className="module-info">
                                            {expandedModules.includes(index) ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                            <span className="module-title">{module.title}</span>
                                        </div>
                                        <div className="module-meta">
                                            <span>{module.lectures} lectures</span>
                                            <span>•</span>
                                            <span>{module.duration}</span>
                                        </div>
                                    </button>

                                    {expandedModules.includes(index) && (
                                        <div className="lessons-list">
                                            {module.lessons.map((lesson) => (
                                                <div key={lesson.id} className="lesson-item">
                                                    <div className="lesson-info">
                                                        {lesson.preview ? <Play size={16} /> : <Lock size={16} />}
                                                        <span className="lesson-title">{lesson.title}</span>
                                                        {lesson.preview && <span className="preview-badge">Preview</span>}
                                                    </div>
                                                    <span className="lesson-duration">{lesson.duration}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'instructor' && (
                    <div className="instructor-tab">
                        <div className="instructor-card">
                            <div className="instructor-avatar">{course.instructor.avatar}</div>
                            <div className="instructor-info">
                                <h3>{course.instructor.name}</h3>
                                <p className="instructor-title">{course.instructor.title}</p>
                                <div className="instructor-stats">
                                    <span><Star size={16} fill="#fbbf24" color="#fbbf24" /> {course.instructor.rating} Rating</span>
                                    <span><Users size={16} /> {course.instructor.students.toLocaleString()} Students</span>
                                    <span><BookOpen size={16} /> {course.instructor.courses} Courses</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'reviews' && (
                    <div className="reviews-tab">
                        <div className="reviews-summary">
                            <div className="average-rating">
                                <span className="big-rating">{course.rating}</span>
                                <div className="stars">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <Star key={i} size={20} fill="#fbbf24" color="#fbbf24" />
                                    ))}
                                </div>
                                <span className="total-reviews">{course.totalRatings.toLocaleString()} reviews</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default CourseDetail
