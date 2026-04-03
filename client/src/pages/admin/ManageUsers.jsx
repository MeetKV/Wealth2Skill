import React, { useState, useEffect } from 'react'
import api from '../../services/api'
import {
    Search,
    Filter,
    MoreVertical,
    Shield,
    UserX,
    CheckCircle,
    Trash2,
    Plus,
    X
} from 'lucide-react'
import './ManageUsers.css'

const ManageUsers = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [filterRole, setFilterRole] = useState('all')
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    
    // Add User Modal State
    const [showAddModal, setShowAddModal] = useState(false)
    const [newUser, setNewUser] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        role: 'user'
    })
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
        fetchUsers()
    }, [])

    const fetchUsers = async () => {
        try {
            const response = await api.get('/admin/users')
            if (response.data.success) {
                setUsers(response.data.users)
            }
        } catch (error) {
            console.error('Failed to fetch users:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleDeleteUser = async (userId) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return
        try {
            const response = await api.delete(`/admin/users/${userId}`)
            if (response.data.success) {
                setUsers(users.filter(u => u.id !== userId))
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to delete user')
        }
    }

    const handleUpdateRole = async (userId, newRole) => {
        try {
            await api.put(`/admin/users/${userId}`, { role: newRole })
            setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u))
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to update role')
        }
    }

    const handleAddUser = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        try {
            const response = await api.post('/admin/users', newUser)
            if (response.data.success) {
                setUsers([response.data.user, ...users])
                setShowAddModal(false)
                setNewUser({
                    name: '',
                    email: '',
                    password: '',
                    phone: '',
                    role: 'user'
                })
                alert('User created successfully')
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to create user')
        } finally {
            setIsSubmitting(false)
        }
    }

    const getStatusColor = (isVerified) => {
        return isVerified ? 'green' : 'orange'
    }

    const filteredUsers = users.filter(user => {
        const nameMatch = user.name?.toLowerCase().includes(searchTerm.toLowerCase()) || false
        const emailMatch = user.email?.toLowerCase().includes(searchTerm.toLowerCase()) || false
        const matchesRole = filterRole === 'all' || user.role === filterRole
        return (nameMatch || emailMatch) && matchesRole
    })

    return (
        <div className="manage-users-page">
            <div className="page-header">
                <div className="header-title">
                    <h2>User Management</h2>
                    <p>Manage and monitor user accounts ({users.length} total)</p>
                </div>
                <div className="header-actions">
                    <button className="add-user-btn" onClick={() => setShowAddModal(true)}>
                        <Plus size={18} style={{ marginRight: '6px' }} />
                        Add New User
                    </button>
                </div>
            </div>

            <div className="controls-bar">
                <div className="search-box">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search users by name or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="filters">
                    <div className="filter-dropdown">
                        <Filter size={18} />
                        <select
                            value={filterRole}
                            onChange={(e) => setFilterRole(e.target.value)}
                        >
                            <option value="all">All Roles</option>
                            <option value="user">User</option>
                            <option value="instructor">Instructor</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="users-table-container">
                {loading ? (
                    <div style={{ padding: '2rem', textAlign: 'center' }}>Loading users...</div>
                ) : (
                    <table className="users-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>User</th>
                                <th>Phone</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Join Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                                    {filteredUsers.map(user => (
                                <tr key={user.id}>
                                    <td>
                                        <span className="id-cell">#{user.id}</span>
                                    </td>
                                    <td>
                                        <div className="user-cell">
                                            <div className="user-avatar">{user.name?.charAt(0).toUpperCase() || '?'}</div>
                                            <div className="user-info">
                                                <span className="user-name">{user.name}</span>
                                                <span className="user-email">{user.email}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="phone-cell">{user.phone || '--'}</span>
                                    </td>
                                    <td>
                                        <select
                                            className="role-badge"
                                            value={user.role}
                                            onChange={(e) => handleUpdateRole(user.id, e.target.value)}
                                            style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '4px', color: '#1e293b', padding: '4px 8px', cursor: 'pointer', fontWeight: '500' }}
                                        >
                                            <option value="user">User</option>
                                            <option value="instructor">Instructor</option>
                                            <option value="admin">Admin</option>
                                        </select>
                                    </td>
                                    <td>
                                        <span className={`status-badge ${getStatusColor(user.is_verified)}`}>
                                            {user.is_verified ? 'Verified' : 'Unverified'}
                                        </span>
                                    </td>
                                    <td>{new Date(user.created_at).toLocaleDateString()}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button
                                                className="action-btn danger"
                                                title="Delete User"
                                                onClick={() => handleDeleteUser(user.id)}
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

            {/* Add User Modal */}
            {showAddModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3>Add New User</h3>
                            <button className="close-btn" onClick={() => setShowAddModal(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleAddUser}>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    required
                                    value={newUser.name}
                                    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                                    placeholder="Enter full name"
                                />
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    required
                                    value={newUser.email}
                                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                                    placeholder="Enter email address"
                                />
                            </div>
                            <div className="form-group">
                                <label>Password</label>
                                <input
                                    type="password"
                                    required
                                    value={newUser.password}
                                    onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                                    placeholder="Min. 8 characters"
                                />
                            </div>
                            <div className="form-group">
                                <label>Phone Number</label>
                                <input
                                    type="text"
                                    value={newUser.phone}
                                    onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                                    placeholder="Enter phone number (optional)"
                                />
                            </div>
                            <div className="form-group">
                                <label>User Role</label>
                                <select
                                    value={newUser.role}
                                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                                >
                                    <option value="user">User (Student)</option>
                                    <option value="instructor">Instructor</option>
                                    <option value="admin">Administrator</option>
                                </select>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="cancel-btn" onClick={() => setShowAddModal(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                                    {isSubmitting ? 'Creating...' : 'Create User'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

export default ManageUsers
