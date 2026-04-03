import { useState, useEffect } from "react";
import api from '../../services/api'
import { Link } from 'react-router-dom'
import { Clock, DollarSign, CheckCircle, AlertCircle, Eye, MessageSquare } from 'lucide-react'
import './MyJobs.css'

const MyJobs = () => {
    const [activeTab, setActiveTab] = useState('active')

    const [jobs, setJobs] = useState({ active: [], pending: [], completed: [] })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchMyJobs()
    }, [])

    const fetchMyJobs = async () => {
        try {
            const response = await api.get('/jobs/my-jobs')
            if (response.data.success) {
                // Group jobs by status
                const grouped = { active: [], pending: [], completed: [] }
                response.data.jobs.forEach(job => {
                    const mappedJob = {
                        id: job.id,
                        title: job.title,
                        client: job.client,
                        budget: job.budget,
                        deadline: job.deadline,
                        status: job.application_status === 'in-progress' ? 'in-progress' : job.application_status,
                        progress: job.progress || 0,
                        appliedDate: new Date(job.applied_at).toLocaleDateString(),
                        completedDate: job.application_status === 'completed' ? new Date(job.applied_at).toLocaleDateString() : null
                    }

                    if (job.application_status === 'pending') {
                        grouped.pending.push(mappedJob)
                    } else if (job.application_status === 'in-progress') {
                        grouped.active.push(mappedJob)
                    } else if (job.application_status === 'completed') {
                        grouped.completed.push(mappedJob)
                    }
                })
                setJobs(grouped)
            }
        } catch (error) {
            console.error('Failed to fetch my jobs', error)
        } finally {
            setLoading(false)
        }
    }

    const currentJobs = jobs[activeTab] || []

    return (
        <div className="my-jobs-page">
            <div className="page-header">
                <h1>My Jobs</h1>
                <Link to="/earn" className="btn btn-primary">
                    Find More Jobs
                </Link>
            </div>

            <div className="jobs-tabs">
                <button
                    className={`tab ${activeTab === 'active' ? 'active' : ''}`}
                    onClick={() => setActiveTab('active')}
                >
                    Active ({jobs.active.length})
                </button>
                <button
                    className={`tab ${activeTab === 'pending' ? 'active' : ''}`}
                    onClick={() => setActiveTab('pending')}
                >
                    Pending ({jobs.pending.length})
                </button>
                <button
                    className={`tab ${activeTab === 'completed' ? 'active' : ''}`}
                    onClick={() => setActiveTab('completed')}
                >
                    Completed ({jobs.completed.length})
                </button>
            </div>

            <div className="jobs-list">
                {currentJobs.map((job) => (
                    <div key={job.id} className={`job-item ${job.status}`}>
                        <div className="job-info">
                            <h3>{job.title}</h3>
                            <p className="client-name">{job.client}</p>
                            {job.progress && (
                                <div className="progress-section">
                                    <div className="progress-bar">
                                        <div className="progress-fill" style={{ width: `${job.progress}%` }}></div>
                                    </div>
                                    <span>{job.progress}% complete</span>
                                </div>
                            )}
                        </div>
                        <div className="job-meta">
                            <div className="budget">
                                <DollarSign size={16} />
                                ₹{job.budget.toLocaleString()}
                            </div>
                            {job.deadline && (
                                <div className="deadline">
                                    <Clock size={16} />
                                    {job.deadline}
                                </div>
                            )}
                            {job.appliedDate && (
                                <div className="applied-date">
                                    <Clock size={16} />
                                    Applied {job.appliedDate}
                                </div>
                            )}
                            {job.completedDate && (
                                <div className="completed-date">
                                    <CheckCircle size={16} />
                                    Completed {job.completedDate}
                                </div>
                            )}
                        </div>
                        <div className="job-actions">
                            <Link to={`/earn/job/${job.id}`} className="action-btn view">
                                <Eye size={16} />
                                View
                            </Link>
                            {job.status === 'in-progress' && (
                                <button className="action-btn message">
                                    <MessageSquare size={16} />
                                    Message
                                </button>
                            )}
                        </div>
                    </div>
                ))}

                {currentJobs.length === 0 && (
                    <div className="empty-state">
                        <AlertCircle size={48} />
                        <h3>No jobs found</h3>
                        <p>You don't have any {activeTab} jobs at the moment.</p>
                        <Link to="/earn" className="btn btn-primary">Find Jobs</Link>
                    </div>
                )}
            </div>
        </div>
    )
}

export default MyJobs
