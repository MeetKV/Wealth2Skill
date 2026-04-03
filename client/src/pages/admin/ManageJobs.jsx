import React, { useState, useEffect } from 'react'
import api from '../../services/api'
import {
    Search,
    Filter,
    Briefcase,
    DollarSign,
    Trash2
} from 'lucide-react'
import './ManageJobs.css'

const ManageJobs = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [jobs, setJobs] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchJobs()
    }, [])

    const fetchJobs = async () => {
        try {
            const response = await api.get('/admin/jobs')
            if (response.data.success) {
                setJobs(response.data.jobs)
            }
        } catch (error) {
            console.error('Failed to fetch jobs:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleDeleteJob = async (jobId) => {
        if (!window.confirm('Are you sure you want to delete this job?')) return
        try {
            const response = await api.delete(`/admin/jobs/${jobId}`)
            if (response.data.success) {
                setJobs(jobs.filter(j => j.id !== jobId))
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to delete job')
        }
    }

    const filteredJobs = jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (job.client || '').toLowerCase().includes(searchTerm.toLowerCase())
        return matchesSearch
    })

    return (
        <div className="manage-jobs-page">
            <div className="page-header">
                <div className="header-title">
                    <h2>Job Management</h2>
                    <p>Oversee job postings and recruitment ({jobs.length} jobs)</p>
                </div>
            </div>

            <div className="controls-bar">
                <div className="search-box">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search jobs or clients..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="jobs-table-container">
                {loading ? (
                    <div style={{ padding: '2rem', textAlign: 'center' }}>Loading jobs...</div>
                ) : (
                    <table className="jobs-table">
                        <thead>
                            <tr>
                                <th>Job Details</th>
                                <th>Client</th>
                                <th>Budget</th>
                                <th>Status</th>
                                <th>Applications</th>
                                <th>Posted</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredJobs.map(job => (
                                <tr key={job.id}>
                                    <td>
                                        <div className="job-cell">
                                            <div className="job-avatar">
                                                <Briefcase size={20} />
                                            </div>
                                            <div className="job-info">
                                                <span className="job-title">{job.title}</span>
                                                <span className="job-company">{job.type} • {job.difficulty}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{job.client}</td>
                                    <td>
                                        <div className="meta-item">
                                            <DollarSign size={14} />
                                            <span>₹{job.budget?.toLocaleString()}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`status-badge ${job.status === 'open' ? 'green' : 'gray'}`}>
                                            {job.status}
                                        </span>
                                    </td>
                                    <td>{job.applicationCount || 0}</td>
                                    <td>{new Date(job.created_at).toLocaleDateString()}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button
                                                className="action-btn danger"
                                                title="Delete Job"
                                                onClick={() => handleDeleteJob(job.id)}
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

export default ManageJobs
