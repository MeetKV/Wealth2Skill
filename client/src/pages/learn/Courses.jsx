import { useState, useEffect } from "react";
import api from '../../services/api'
import { Link } from 'react-router-dom'
import {
    Search,
    Filter,
    Star,
    Clock,
    Users,
    Play,
    ChevronDown,
    Grid,
    List,
    BookOpen,
    TrendingUp,
    Sparkles
} from 'lucide-react'
import './Courses.css'

const Courses = () => {
    const [viewMode, setViewMode] = useState('grid')
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [searchQuery, setSearchQuery] = useState('')

    const categories = [
        { id: 'all', name: 'All Courses', icon: Grid },
        { id: 'programming', name: 'Programming', icon: '💻' },
        { id: 'design', name: 'Design', icon: '🎨' },
        { id: 'marketing', name: 'Marketing', icon: '📣' },
        { id: 'finance', name: 'Finance', icon: '💰' },
        { id: 'data', name: 'Data Science', icon: '📊' },
        { id: 'ai', name: 'AI & ML', icon: '🤖' },
    ]

    const [courses, setCourses] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchCourses()
    }, [selectedCategory, searchQuery])

    const fetchCourses = async () => {
        try {
            setLoading(true)
            const params = {}
            if (selectedCategory && selectedCategory !== 'all') params.category = selectedCategory
            if (searchQuery) params.search = searchQuery

            const response = await api.get('/courses', { params })

            if (response.data.success) {
                setCourses(response.data.courses)
            }
        } catch (error) {
            console.error('Error fetching courses:', error)
        } finally {
            setLoading(false)
        }
    }

    const filteredCourses = courses // Filtering is now handled by backend

    return (
        <div className="courses-page">
            {/* Header */}
            <div className="courses-header">
                <div className="header-text">
                    <h1>Explore Courses</h1>
                    <p>Learn high-value skills from industry experts</p>
                </div>
                <div className="header-stats">
                    <div className="stat-item">
                        <BookOpen size={20} />
                        <span>500+ Courses</span>
                    </div>
                    <div className="stat-item">
                        <Users size={20} />
                        <span>50K+ Students</span>
                    </div>
                    <div className="stat-item">
                        <TrendingUp size={20} />
                        <span>95% Success Rate</span>
                    </div>
                </div>
            </div>

            {/* Categories */}
            <div className="categories-section">
                <div className="categories-scroll">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(cat.id)}
                        >
                            {typeof cat.icon === 'string' ? (
                                <span className="category-emoji">{cat.icon}</span>
                            ) : (
                                <cat.icon size={18} />
                            )}
                            <span>{cat.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Filters Bar */}
            <div className="filters-bar">
                <div className="search-box">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search courses..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className="filter-options">
                    <button className="filter-btn">
                        <Filter size={18} />
                        <span>Filters</span>
                        <ChevronDown size={16} />
                    </button>

                    <select className="sort-select">
                        <option>Most Popular</option>
                        <option>Highest Rated</option>
                        <option>Newest</option>
                        <option>Price: Low to High</option>
                        <option>Price: High to Low</option>
                    </select>

                    <div className="view-toggle">
                        <button
                            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                            onClick={() => setViewMode('grid')}
                        >
                            <Grid size={18} />
                        </button>
                        <button
                            className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                            onClick={() => setViewMode('list')}
                        >
                            <List size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Results Count */}
            <div className="results-info">
                <span>{filteredCourses.length} courses found</span>
            </div>

            {/* Courses Grid */}
            {loading ? (
                <div style={{ padding: '3rem', textAlign: 'center', color: '#94a3b8' }}>
                    <p>Loading courses...</p>
                </div>
            ) : filteredCourses.length === 0 ? (
                <div style={{ padding: '3rem', textAlign: 'center', color: '#94a3b8' }}>
                    <h3 style={{ color: '#e2e8f0', marginBottom: '0.5rem' }}>No courses found</h3>
                    <p>Try adjusting your search or category filter.</p>
                </div>
            ) : (
                <div className={`courses-grid ${viewMode}`}>
                    {filteredCourses.map((course) => (
                        <Link to={`/learn/course/${course.id}`} key={course.id} className="course-card">
                            <div className="course-image">
                                <span className="course-emoji">{course.image}</span>
                                {course.is_bestseller ? <span className="badge bestseller">Bestseller</span> : null}
                                {course.is_new ? <span className="badge new">New</span> : null}
                                <div className="course-play">
                                    <Play size={24} />
                                </div>
                            </div>
                            <div className="course-content">
                                <div className="course-meta">
                                    <span className="course-level">{course.level}</span>
                                    <span className="course-duration">
                                        <Clock size={14} />
                                        {course.duration}
                                    </span>
                                </div>
                                <h3 className="course-title">{course.title}</h3>
                                <p className="course-instructor">by {course.instructor}</p>
                                <div className="course-stats">
                                    <div className="rating">
                                        <Star size={14} fill="#fbbf24" color="#fbbf24" />
                                        <span className="rating-value">{course.rating}</span>
                                        <span className="rating-count">({course.students.toLocaleString()})</span>
                                    </div>
                                </div>
                                <div className="course-footer">
                                    <div className="course-price">
                                        <span className="current-price">₹{course.price.toLocaleString()}</span>
                                        <span className="original-price">₹{course.original_price?.toLocaleString()}</span>
                                    </div>
                                    <button className="enroll-btn">Enroll Now</button>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Courses
