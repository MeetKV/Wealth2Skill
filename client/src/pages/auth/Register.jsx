import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { Mail, Lock, Eye, EyeOff, User, Phone, Loader2 } from 'lucide-react'

const Register = () => {
    const navigate = useNavigate()
    const { register, error, setError } = useAuth()
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        role: 'user'
    })
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [validationError, setValidationError] = useState('')

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
        setError(null)
        setValidationError('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (formData.password !== formData.confirmPassword) {
            setValidationError('Passwords do not match')
            return
        }

        if (formData.password.length < 8) {
            setValidationError('Password must be at least 8 characters')
            return
        }

        setLoading(true)

        const result = await register({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            password: formData.password,
            role: formData.role
        })

        if (result.success) {
            // OTP verification disabled - go directly to login
            navigate('/login')
        }

        setLoading(false)
    }

    return (
        <>
            <h2 className="auth-title">Create Account</h2>
            <p className="auth-subtitle">Join Wealth2Skill and start your journey</p>

            <form className="auth-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <div className="input-with-icon">
                        <User size={18} className="input-icon" />
                        <input
                            type="text"
                            name="name"
                            className="form-input with-icon"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <div className="input-with-icon">
                        <Mail size={18} className="input-icon" />
                        <input
                            type="email"
                            name="email"
                            className="form-input with-icon"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <div className="input-with-icon">
                        <Phone size={18} className="input-icon" />
                        <input
                            type="tel"
                            name="phone"
                            className="form-input with-icon"
                            placeholder="Enter your phone number"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">I want to</label>
                    <div className="role-select">
                        <label className={`role-option ${formData.role === 'user' ? 'active' : ''}`}>
                            <input
                                type="radio"
                                name="role"
                                value="user"
                                checked={formData.role === 'user'}
                                onChange={handleChange}
                            />
                            <span className="role-icon">🎓</span>
                            <span className="role-label">Learn & Earn</span>
                        </label>
                        <label className={`role-option ${formData.role === 'instructor' ? 'active' : ''}`}>
                            <input
                                type="radio"
                                name="role"
                                value="instructor"
                                checked={formData.role === 'instructor'}
                                onChange={handleChange}
                            />
                            <span className="role-icon">👨‍🏫</span>
                            <span className="role-label">Teach & Mentor</span>
                        </label>
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <div className="input-with-icon">
                            <Lock size={18} className="input-icon" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                className="form-input with-icon"
                                placeholder="Create password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Confirm Password</label>
                        <div className="input-with-icon">
                            <Lock size={18} className="input-icon" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="confirmPassword"
                                className="form-input with-icon"
                                placeholder="Confirm password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                            <button
                                type="button"
                                className="input-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>
                </div>

                {(error || validationError) && (
                    <div className="form-error">{error || validationError}</div>
                )}

                <label className="form-check">
                    <input type="checkbox" required />
                    <span>I agree to the <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a></span>
                </label>

                <button type="submit" className="btn btn-primary w-full btn-lg" disabled={loading}>
                    {loading ? (
                        <>
                            <Loader2 size={20} className="spin" />
                            <span>Creating account...</span>
                        </>
                    ) : (
                        <span>Create Account</span>
                    )}
                </button>
            </form>

            <p className="auth-link">
                Already have an account? <Link to="/login">Sign In</Link>
            </p>

            <style>{`
        .input-with-icon {
          position: relative;
        }
        .input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }
        .form-input.with-icon {
          padding-left: 2.75rem;
        }
        .input-toggle {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 0;
        }
        .role-select {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
        }
        .role-option {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem;
          background: var(--bg-tertiary);
          border: 2px solid var(--border-color);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .role-option input {
          display: none;
        }
        .role-option:hover {
          border-color: var(--primary);
        }
        .role-option.active {
          border-color: var(--primary);
          background: rgba(99, 102, 241, 0.1);
        }
        .role-icon {
          font-size: 1.5rem;
        }
        .role-label {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-primary);
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        @media (max-width: 480px) {
          .form-row {
            grid-template-columns: 1fr;
          }
        }
        .spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
        </>
    )
}

export default Register
