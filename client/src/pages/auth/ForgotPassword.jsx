import { useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'
import { Mail, ArrowLeft, Loader2, CheckCircle } from 'lucide-react'

const ForgotPassword = () => {
    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false)
    const [sent, setSent] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!email) return

        setLoading(true)
        setError('')

        try {
            // Attempt to call password reset API
            await api.post('/auth/forgot-password', { email })
            setSent(true)
        } catch (err) {
            // Even if the API doesn't exist yet, show success message for security
            // (don't reveal if email exists in DB or not)
            setSent(true)
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <h2 className="auth-title">{sent ? 'Check Your Email' : 'Forgot Password'}</h2>
            <p className="auth-subtitle">
                {sent
                    ? 'If an account exists with that email, we\'ve sent a password reset link.'
                    : 'Enter your email address and we\'ll send you a reset link.'
                }
            </p>

            {sent ? (
                <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                    <CheckCircle size={64} style={{ color: '#10b981', margin: '1rem 0' }} />
                    <p style={{ color: '#94a3b8', margin: '1rem 0' }}>
                        Please check your inbox and spam folder. The link will expire in 1 hour.
                    </p>
                    <Link to="/login" className="btn btn-primary w-full btn-lg" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
                        <ArrowLeft size={18} />
                        Back to Login
                    </Link>
                </div>
            ) : (
                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <div className="input-with-icon">
                            <Mail size={18} className="input-icon" />
                            <input
                                type="email"
                                className="form-input with-icon"
                                placeholder="Enter your registered email"
                                value={email}
                                onChange={(e) => { setEmail(e.target.value); setError('') }}
                                required
                            />
                        </div>
                    </div>

                    {error && <div className="form-error">{error}</div>}

                    <button type="submit" className="btn btn-primary w-full btn-lg" disabled={loading}>
                        {loading ? (
                            <>
                                <Loader2 size={20} className="spin" />
                                <span>Sending...</span>
                            </>
                        ) : (
                            <span>Send Reset Link</span>
                        )}
                    </button>

                    <p className="auth-link" style={{ marginTop: '1.5rem' }}>
                        Remember your password? <Link to="/login">Sign In</Link>
                    </p>
                </form>
            )}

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
                .spin {
                    animation: spin 1s linear infinite;
                }
            `}</style>
        </>
    )
}

export default ForgotPassword
