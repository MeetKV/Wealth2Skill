import { useState, useEffect } from "react";
import api from '../../services/api'
import { useParams, Link } from 'react-router-dom'
import {
    Clock,
    DollarSign,
    Star,
    Users,
    MapPin,
    Calendar,
    CheckCircle,
    FileText,
    Send,
    Bookmark,
    Share2,
    AlertCircle,
    Briefcase
} from 'lucide-react'
import './JobDetail.css'

const JobDetail = () => {
    const { id } = useParams()
    const [job, setJob] = useState(null)
    const [loading, setLoading] = useState(true)
    const [applying, setApplying] = useState(false)
    const [bidAmount, setBidAmount] = useState('')
    const [proposal, setProposal] = useState('')

    useEffect(() => {
        fetchJobDetail()
    }, [id])

    const fetchJobDetail = async () => {
        try {
            setLoading(true)
            const response = await api.get(`/jobs/${id}`)
            if (response.data.success) {
                const j = response.data.job
                setJob({
                    ...j,
                    budget: { min: j.budget, max: j.budget },
                    client: {
                        name: j.client,
                        avatar: '🏢',
                        rating: 4.8,
                        totalJobs: 25,
                        totalSpent: '₹10,00,000+',
                        location: 'India',
                        memberSince: 'Jan 2024',
                        verified: true
                    },
                    posted: new Date(j.created_at).toLocaleDateString(),
                    deadline: j.deadline || '14 days left',
                    level: j.difficulty,
                    skills: j.skills_required ? j.skills_required.split(',').map(s => s.trim()) : [],
                    requirements: [
                        'Strong understanding of ' + (j.skills_required || 'required skills'),
                        'Available to start within 1 week',
                        'Good communication and problem solving'
                    ],
                    proposals: Math.floor(Math.random() * 20) + 5,
                    attachments: [
                        { name: 'Job_Description.pdf', size: '1.2 MB' }
                    ]
                })
            }
        } catch (error) {
            console.error('Failed to fetch job detail', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            setApplying(true)
            const response = await api.post(`/jobs/${id}/apply`)
            if (response.data.success) {
                alert('Application submitted successfully!')
                fetchJobDetail()
            } else {
                alert(response.data.message)
            }
        } catch (error) {
            console.error('Apply error:', error)
            alert(error.response?.data?.message || 'Failed to submit proposal')
        } finally {
            setApplying(false)
        }
    }

    if (loading) return <div className="p-8 text-center text-white">Loading...</div>
    if (!job) return <div className="p-8 text-center text-white">Job not found</div>

    return (
        <div className="job-detail-page">
            <div className="job-detail-grid">
                {/* Main Content */}
                <div className="job-main-content">
                    {/* Header */}
                    <div className="job-detail-header">
                        <div className="breadcrumb">
                            <Link to="/earn">Jobs</Link>
                            <span>/</span>
                            <span>Web Development</span>
                        </div>
                        <h1>{job.title}</h1>
                        <div className="job-meta-row">
                            <span className="job-type">{job.type}</span>
                            <span className="job-level">{job.level}</span>
                            <span className="job-posted">
                                <Clock size={14} />
                                Posted {job.posted}
                            </span>
                            <span className="job-deadline">
                                <Calendar size={14} />
                                {job.deadline}
                            </span>
                        </div>
                    </div>

                    {/* Description */}
                    <section className="job-section">
                        <h2>Job Description</h2>
                        <div className="job-description">
                            {job.description.split('\n').map((line, idx) => (
                                <p key={idx}>{line}</p>
                            ))}
                        </div>
                    </section>

                    {/* Skills */}
                    <section className="job-section">
                        <h2>Required Skills</h2>
                        <div className="skills-list">
                            {job.skills.map((skill, idx) => (
                                <span key={idx} className="skill-tag">{skill}</span>
                            ))}
                        </div>
                    </section>

                    {/* Requirements */}
                    <section className="job-section">
                        <h2>Requirements</h2>
                        <ul className="requirements-list">
                            {job.requirements.map((req, idx) => (
                                <li key={idx}>
                                    <CheckCircle size={16} />
                                    {req}
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Attachments */}
                    <section className="job-section">
                        <h2>Attachments</h2>
                        <div className="attachments-list">
                            {job.attachments.map((file, idx) => (
                                <a key={idx} href="#" className="attachment-item">
                                    <FileText size={20} />
                                    <div className="attachment-info">
                                        <span className="attachment-name">{file.name}</span>
                                        <span className="attachment-size">{file.size}</span>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </section>

                    {/* Submit Proposal */}
                    <section className="job-section proposal-section">
                        <h2>Submit Your Proposal</h2>
                        <form onSubmit={handleSubmit} className="proposal-form">
                            <div className="form-group">
                                <label className="form-label">Your Bid Amount (₹)</label>
                                <div className="bid-input-wrapper">
                                    <DollarSign size={18} />
                                    <input
                                        type="number"
                                        className="form-input"
                                        placeholder="Enter your bid amount"
                                        value={bidAmount}
                                        onChange={(e) => setBidAmount(e.target.value)}
                                        required
                                    />
                                </div>
                                <p className="form-hint">Client's budget: ₹{job.budget.min.toLocaleString()} - ₹{job.budget.max.toLocaleString()}</p>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Cover Letter</label>
                                <textarea
                                    className="form-input"
                                    placeholder="Explain why you're the best fit for this job..."
                                    rows={6}
                                    value={proposal}
                                    onChange={(e) => setProposal(e.target.value)}
                                    required
                                ></textarea>
                            </div>

                            <div className="form-actions">
                                <button type="submit" className="btn btn-success btn-lg">
                                    <Send size={18} />
                                    Submit Proposal
                                </button>
                                <button type="button" className="btn btn-secondary">
                                    <Bookmark size={18} />
                                    Save for Later
                                </button>
                            </div>
                        </form>
                    </section>
                </div>

                {/* Sidebar */}
                <div className="job-sidebar">
                    {/* Budget Card */}
                    <div className="sidebar-card budget-card">
                        <div className="budget-display">
                            <span className="budget-label">Budget</span>
                            <span className="budget-amount">
                                ₹{job.budget.min.toLocaleString()} - ₹{job.budget.max.toLocaleString()}
                            </span>
                        </div>
                        <div className="budget-meta">
                            <div className="meta-item">
                                <Clock size={16} />
                                <span>{job.duration}</span>
                            </div>
                            <div className="meta-item">
                                <Users size={16} />
                                <span>{job.proposals} proposals</span>
                            </div>
                        </div>
                    </div>

                    {/* Client Card */}
                    <div className="sidebar-card client-card">
                        <h3>About the Client</h3>
                        <div className="client-header">
                            <div className="client-avatar">{job.client.avatar}</div>
                            <div className="client-info">
                                <span className="client-name">
                                    {job.client.name}
                                    {job.client.verified && <CheckCircle size={14} className="verified" />}
                                </span>
                                <div className="client-rating">
                                    <Star size={14} fill="#fbbf24" color="#fbbf24" />
                                    <span>{job.client.rating}</span>
                                </div>
                            </div>
                        </div>
                        <div className="client-stats">
                            <div className="stat-row">
                                <Briefcase size={16} />
                                <span>{job.client.totalJobs} jobs posted</span>
                            </div>
                            <div className="stat-row">
                                <DollarSign size={16} />
                                <span>{job.client.totalSpent} spent</span>
                            </div>
                            <div className="stat-row">
                                <MapPin size={16} />
                                <span>{job.client.location}</span>
                            </div>
                            <div className="stat-row">
                                <Calendar size={16} />
                                <span>Member since {job.client.memberSince}</span>
                            </div>
                        </div>
                    </div>

                    {/* Share */}
                    <div className="sidebar-card">
                        <button className="share-job-btn">
                            <Share2 size={18} />
                            Share this Job
                        </button>
                    </div>

                    {/* Warning */}
                    <div className="sidebar-card warning-card">
                        <AlertCircle size={20} />
                        <p>Never pay for work upfront. Only share personal information through our secure platform.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default JobDetail
