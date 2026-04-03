import { useState, useEffect } from "react";
import api from '../../services/api'
import { useNavigate } from 'react-router-dom'
import { DollarSign, Clock, FileText, Plus, X, Loader2 } from 'lucide-react'
import './PostJob.css'

const PostJob = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        skills: [],
        budgetType: 'fixed',
        budgetMin: '',
        budgetMax: '',
        duration: '',
        level: 'intermediate'
    })
    const [newSkill, setNewSkill] = useState('')

    const categories = [
        'Web Development',
        'Mobile Development',
        'UI/UX Design',
        'Data Science',
        'Content Writing',
        'Digital Marketing',
        'Video Editing',
        'Other'
    ]

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const addSkill = () => {
        if (newSkill && !formData.skills.includes(newSkill)) {
            setFormData({ ...formData, skills: [...formData.skills, newSkill] })
            setNewSkill('')
        }
    }

    const removeSkill = (skill) => {
        setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const response = await api.post('/jobs', formData)

            if (response.data.success) {
                alert('Job posted successfully!')
                navigate('/earn/my-jobs')
            } else {
                alert(response.data.message || 'Failed to post job')
            }
        } catch (error) {
            console.error('Post job error:', error)
            alert(error.response?.data?.message || 'Failed to post job. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="post-job-page">
            <div className="page-header">
                <h1>Post a New Job</h1>
                <p>Find talented freelancers for your project</p>
            </div>

            <form onSubmit={handleSubmit} className="job-form">
                <div className="form-card">
                    <h2>Job Details</h2>

                    <div className="form-group">
                        <label className="form-label">Job Title *</label>
                        <input
                            type="text"
                            name="title"
                            className="form-input"
                            placeholder="e.g., Build a React Dashboard"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Description *</label>
                        <textarea
                            name="description"
                            className="form-input"
                            placeholder="Describe the job in detail..."
                            rows={6}
                            value={formData.description}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Category *</label>
                        <select
                            name="category"
                            className="form-input form-select"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select a category</option>
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Required Skills</label>
                        <div className="skills-input">
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Add a skill"
                                value={newSkill}
                                onChange={(e) => setNewSkill(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                            />
                            <button type="button" className="add-skill-btn" onClick={addSkill}>
                                <Plus size={18} />
                            </button>
                        </div>
                        <div className="skills-tags">
                            {formData.skills.map((skill) => (
                                <span key={skill} className="skill-tag">
                                    {skill}
                                    <button type="button" onClick={() => removeSkill(skill)}>
                                        <X size={14} />
                                    </button>
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="form-card">
                    <h2>Budget & Timeline</h2>

                    <div className="form-group">
                        <label className="form-label">Budget Type</label>
                        <div className="budget-type-options">
                            <label className={`budget-option ${formData.budgetType === 'fixed' ? 'active' : ''}`}>
                                <input
                                    type="radio"
                                    name="budgetType"
                                    value="fixed"
                                    checked={formData.budgetType === 'fixed'}
                                    onChange={handleChange}
                                />
                                <DollarSign size={20} />
                                <span>Fixed Price</span>
                            </label>
                            <label className={`budget-option ${formData.budgetType === 'hourly' ? 'active' : ''}`}>
                                <input
                                    type="radio"
                                    name="budgetType"
                                    value="hourly"
                                    checked={formData.budgetType === 'hourly'}
                                    onChange={handleChange}
                                />
                                <Clock size={20} />
                                <span>Hourly Rate</span>
                            </label>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Minimum Budget (₹)</label>
                            <input
                                type="number"
                                name="budgetMin"
                                className="form-input"
                                placeholder="10,000"
                                value={formData.budgetMin}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Maximum Budget (₹)</label>
                            <input
                                type="number"
                                name="budgetMax"
                                className="form-input"
                                placeholder="50,000"
                                value={formData.budgetMax}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Project Duration</label>
                        <select
                            name="duration"
                            className="form-input form-select"
                            value={formData.duration}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select duration</option>
                            <option value="less-than-week">Less than 1 week</option>
                            <option value="1-2-weeks">1-2 weeks</option>
                            <option value="2-4-weeks">2-4 weeks</option>
                            <option value="1-3-months">1-3 months</option>
                            <option value="3-6-months">3-6 months</option>
                            <option value="ongoing">Ongoing</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Experience Level</label>
                        <div className="level-options">
                            {['entry', 'intermediate', 'expert'].map((level) => (
                                <label key={level} className={`level-option ${formData.level === level ? 'active' : ''}`}>
                                    <input
                                        type="radio"
                                        name="level"
                                        value={level}
                                        checked={formData.level === level}
                                        onChange={handleChange}
                                    />
                                    <span>{level.charAt(0).toUpperCase() + level.slice(1)}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="form-actions">
                    <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
                        Cancel
                    </button>
                    <button type="submit" className="btn btn-success btn-lg" disabled={loading}>
                        {loading ? (
                            <>
                                <Loader2 size={20} className="spin" />
                                Posting...
                            </>
                        ) : (
                            <>
                                <FileText size={20} />
                                Post Job
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default PostJob
