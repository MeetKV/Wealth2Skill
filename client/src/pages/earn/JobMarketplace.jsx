import { useState, useEffect } from "react";
import api from '../../services/api'
import { Link } from 'react-router-dom'
import {
    Search,
    Filter,
    Clock,
    DollarSign,
    Briefcase,
    Star,
    ChevronDown,
    Bookmark,
    BookmarkCheck,
    TrendingUp,
    Users,
    Zap,
    Loader2
} from 'lucide-react'
import './JobMarketplace.css'

const JobMarketplace = () => {
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedSkill, setSelectedSkill] = useState('all')
    const [sortBy, setSortBy] = useState('recent')
    const [bookmarkedJobs, setBookmarkedJobs] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('bookmarkedJobs') || '[]')
        } catch { return [] }
    })

    const skills = [
        { id: 'all', name: 'All Skills' },
        { id: 'web-dev', name: 'Web Development' },
        { id: 'mobile', name: 'Mobile Apps' },
        { id: 'design', name: 'UI/UX Design' },
        { id: 'data', name: 'Data Science' },
        { id: 'writing', name: 'Content Writing' },
        { id: 'marketing', name: 'Digital Marketing' },
        { id: 'video', name: 'Video Editing' },
    ]

    const [jobs, setJobs] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchJobs()
    }, [searchQuery])

    const fetchJobs = async () => {
        try {
            setLoading(true)
            const params = {}
            if (searchQuery) params.search = searchQuery

            const response = await api.get('/jobs', { params })
            if (response.data.success) {
                const mappedJobs = response.data.jobs.map(job => ({
                    ...job,
                    budget: { min: job.budget, max: job.budget },
                    skills: job.skills_required ? job.skills_required.split(',').map(s => s.trim()) : [],
                    clientRating: 4.8,
                    proposals: Math.floor(Math.random() * 20) + 5,
                    posted: new Date(job.created_at).toLocaleDateString(),
                    postedTimestamp: new Date(job.created_at).getTime(),
                    level: job.difficulty,
                    icon: '💼',
                    duration: job.deadline || 'Flexible'
                }))
                setJobs(mappedJobs)
            }
        } catch (error) {
            console.error('Failed to fetch jobs', error)
        } finally {
            setLoading(false)
        }
    }

    const toggleBookmark = (jobId) => {
        let updated
        if (bookmarkedJobs.includes(jobId)) {
            updated = bookmarkedJobs.filter(id => id !== jobId)
        } else {
            updated = [...bookmarkedJobs, jobId]
        }
        setBookmarkedJobs(updated)
        localStorage.setItem('bookmarkedJobs', JSON.stringify(updated))
    }

    // Filter by skill
    const filteredJobs = jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.description.toLowerCase().includes(searchQuery.toLowerCase())

        if (selectedSkill === 'all') return matchesSearch

        const skillMap = {
            'web-dev': ['react', 'javascript', 'html', 'css', 'node', 'web', 'frontend', 'backend', 'fullstack', 'angular', 'vue'],
            'mobile': ['react native', 'flutter', 'ios', 'android', 'mobile', 'swift', 'kotlin'],
            'design': ['ui', 'ux', 'design', 'figma', 'adobe', 'photoshop', 'illustrator'],
            'data': ['data', 'python', 'machine learning', 'sql', 'analytics', 'ai', 'ml'],
            'writing': ['writing', 'content', 'copywriting', 'blog', 'seo content', 'article'],
            'marketing': ['marketing', 'seo', 'social media', 'ads', 'google ads', 'ppc'],
            'video': ['video', 'editing', 'premiere', 'after effects', 'motion', 'animation']
        }

        const keywords = skillMap[selectedSkill] || []
        const jobSkillsLower = job.skills.map(s => s.toLowerCase()).join(' ')
        const titleLower = job.title.toLowerCase()
        const matchesSkill = keywords.some(kw => jobSkillsLower.includes(kw) || titleLower.includes(kw))

        return matchesSearch && matchesSkill
    })

    // Sort
    const sortedJobs = [...filteredJobs].sort((a, b) => {
        switch (sortBy) {
            case 'budget-high':
                return (b.budget.max || 0) - (a.budget.max || 0)
            case 'budget-low':
                return (a.budget.min || 0) - (b.budget.min || 0)
            case 'recent':
            default:
                return (b.postedTimestamp || 0) - (a.postedTimestamp || 0)
        }
    })

    return (
        <div className="job-marketplace">
            {/* Header */}
            <div className="marketplace-header">
                <div className="header-text">
                    <h1>Job Marketplace</h1>
                    <p>Find skill-matched freelance work and earn money</p>
                </div>
                <div className="header-stats">
                    <div className="stat-item">
                        <Briefcase size={20} />
                        <span>{jobs.length} Active Jobs</span>
                    </div>
                </div>
            </div>

            {/* Skills Filter */}
            <div className="skills-filter">
                {skills.map((skill) => (
                    <button
                        key={skill.id}
                        className={`skill-btn ${selectedSkill === skill.id ? 'active' : ''}`}
                        onClick={() => setSelectedSkill(skill.id)}
                    >
                        {skill.name}
                    </button>
                ))}
            </div>

            {/* Search & Filters */}
            <div className="search-filters">
                <div className="search-box">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search jobs by title, skill, or keyword..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="filter-group">
                    <select
                        className="sort-select"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                    >
                        <option value="recent">Most Recent</option>
                        <option value="budget-high">Highest Budget</option>
                        <option value="budget-low">Lowest Budget</option>
                    </select>
                </div>
            </div>

            {/* Results */}
            <div className="results-count">
                <span>{sortedJobs.length} jobs found</span>
            </div>

            {/* Loading State */}
            {loading ? (
                <div style={{ padding: '3rem', textAlign: 'center', color: '#94a3b8' }}>
                    <Loader2 size={32} className="spin" style={{ margin: '0 auto 1rem' }} />
                    <p>Loading jobs...</p>
                </div>
            ) : sortedJobs.length === 0 ? (
                <div style={{ padding: '3rem', textAlign: 'center', color: '#94a3b8' }}>
                    <Briefcase size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
                    <h3 style={{ color: '#e2e8f0', marginBottom: '0.5rem' }}>No jobs found</h3>
                    <p>Try adjusting your search or filter criteria.</p>
                </div>
            ) : (
                /* Jobs List */
                <div className="jobs-list">
                    {sortedJobs.map((job) => (
                        <div key={job.id} className="job-card">
                            <div className="job-header">
                                <div className="job-icon">{job.icon}</div>
                                <div className="job-main">
                                    <div className="job-title-row">
                                        <Link to={`/earn/job/${job.id}`} className="job-title">{job.title}</Link>
                                        <button
                                            className={`bookmark-btn ${bookmarkedJobs.includes(job.id) ? 'bookmarked' : ''}`}
                                            onClick={() => toggleBookmark(job.id)}
                                            title={bookmarkedJobs.includes(job.id) ? 'Remove bookmark' : 'Bookmark this job'}
                                        >
                                            {bookmarkedJobs.includes(job.id)
                                                ? <BookmarkCheck size={18} />
                                                : <Bookmark size={18} />
                                            }
                                        </button>
                                    </div>
                                    <div className="job-meta">
                                        <span className="job-type">{job.type}</span>
                                        <span className="job-level">{job.level}</span>
                                        <span className="job-posted">
                                            <Clock size={14} />
                                            {job.posted}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <p className="job-description">{job.description}</p>

                            <div className="job-skills">
                                {job.skills.map((skill, idx) => (
                                    <span key={idx} className="skill-tag">{skill}</span>
                                ))}
                            </div>

                            <div className="job-footer">
                                <div className="job-budget">
                                    <DollarSign size={18} />
                                    <span>₹{job.budget.min.toLocaleString()}</span>
                                </div>
                                <div className="job-duration">
                                    <Clock size={16} />
                                    <span>{job.duration}</span>
                                </div>
                                <div className="job-proposals">
                                    <Users size={16} />
                                    <span>{job.proposals} proposals</span>
                                </div>
                                <div className="client-info">
                                    <span className="client-name">{job.client}</span>
                                    <div className="client-rating">
                                        <Star size={14} fill="#fbbf24" color="#fbbf24" />
                                        <span>{job.clientRating}</span>
                                    </div>
                                </div>
                            </div>

                            <Link to={`/earn/job/${job.id}`} className="apply-btn">
                                <Zap size={16} />
                                Apply Now
                            </Link>
                        </div>
                    ))}
                </div>
            )}

            <style>{`
                .spin { animation: spin 1s linear infinite; display: block; }
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                .bookmark-btn.bookmarked { color: #6366f1; }
                .bookmark-btn.bookmarked svg { fill: #6366f1; }
            `}</style>
        </div>
    )
}

export default JobMarketplace
