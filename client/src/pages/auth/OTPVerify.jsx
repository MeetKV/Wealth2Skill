import { useState, useRef, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { Loader2, Mail, RefreshCw } from 'lucide-react'

const OTPVerify = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const { verifyOTP, error, setError } = useAuth()
    const email = location.state?.email || ''

    const [otp, setOtp] = useState(['', '', '', '', '', ''])
    const [loading, setLoading] = useState(false)
    const [resendTimer, setResendTimer] = useState(60)
    const [canResend, setCanResend] = useState(false)
    const inputRefs = useRef([])

    useEffect(() => {
        if (!email) {
            navigate('/register')
        }
    }, [email, navigate])

    useEffect(() => {
        if (resendTimer > 0) {
            const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000)
            return () => clearTimeout(timer)
        } else {
            setCanResend(true)
        }
    }, [resendTimer])

    const handleChange = (index, value) => {
        if (value.length > 1) {
            // Handle paste
            const pastedOtp = value.slice(0, 6).split('')
            const newOtp = [...otp]
            pastedOtp.forEach((digit, i) => {
                if (index + i < 6) {
                    newOtp[index + i] = digit
                }
            })
            setOtp(newOtp)
            const nextIndex = Math.min(index + pastedOtp.length, 5)
            inputRefs.current[nextIndex]?.focus()
        } else {
            const newOtp = [...otp]
            newOtp[index] = value
            setOtp(newOtp)

            if (value && index < 5) {
                inputRefs.current[index + 1]?.focus()
            }
        }
        setError(null)
    }

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus()
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const otpString = otp.join('')

        if (otpString.length !== 6) {
            setError('Please enter the complete OTP')
            return
        }

        setLoading(true)
        const result = await verifyOTP(email, otpString)

        if (result.success) {
            navigate('/dashboard')
        }

        setLoading(false)
    }

    const handleResend = async () => {
        if (!canResend) return

        setCanResend(false)
        setResendTimer(60)
        // API call to resend OTP would go here
    }

    return (
        <>
            <div className="otp-header">
                <div className="otp-icon">
                    <Mail size={32} />
                </div>
                <h2 className="auth-title">Verify Your Email</h2>
                <p className="auth-subtitle">
                    We've sent a 6-digit code to<br />
                    <strong>{email}</strong>
                </p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
                <div className="otp-container">
                    {otp.map((digit, index) => (
                        <input
                            key={index}
                            ref={(el) => (inputRefs.current[index] = el)}
                            type="text"
                            inputMode="numeric"
                            maxLength={6}
                            className={`otp-input ${error ? 'error' : ''}`}
                            value={digit}
                            onChange={(e) => handleChange(index, e.target.value.replace(/\D/g, ''))}
                            onKeyDown={(e) => handleKeyDown(index, e)}
                            autoFocus={index === 0}
                        />
                    ))}
                </div>

                {error && <div className="form-error text-center">{error}</div>}

                <button type="submit" className="btn btn-primary w-full btn-lg" disabled={loading}>
                    {loading ? (
                        <>
                            <Loader2 size={20} className="spin" />
                            <span>Verifying...</span>
                        </>
                    ) : (
                        <span>Verify Email</span>
                    )}
                </button>
            </form>

            <div className="resend-section">
                <p className="resend-text">
                    Didn't receive the code?
                </p>
                <button
                    className={`resend-btn ${canResend ? 'active' : ''}`}
                    onClick={handleResend}
                    disabled={!canResend}
                >
                    <RefreshCw size={16} />
                    {canResend ? 'Resend Code' : `Resend in ${resendTimer}s`}
                </button>
            </div>

            <style>{`
        .otp-header {
          text-align: center;
          margin-bottom: 1.5rem;
        }
        .otp-icon {
          width: 64px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(99, 102, 241, 0.1);
          border-radius: 50%;
          color: var(--primary);
          margin: 0 auto 1rem;
        }
        .otp-input {
          width: 50px;
          height: 60px;
          text-align: center;
          font-size: 1.5rem;
          font-weight: 600;
          background: var(--bg-tertiary);
          border: 2px solid var(--border-color);
          border-radius: var(--radius-md);
          color: var(--text-primary);
          transition: all var(--transition-fast);
        }
        .otp-input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px var(--primary-glow);
        }
        .otp-input.error {
          border-color: var(--error);
        }
        .text-center {
          text-align: center;
        }
        .resend-section {
          text-align: center;
          margin-top: 1.5rem;
        }
        .resend-text {
          font-size: 0.875rem;
          color: var(--text-muted);
          margin-bottom: 0.5rem;
        }
        .resend-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-size: 0.875rem;
          cursor: not-allowed;
        }
        .resend-btn.active {
          color: var(--primary);
          cursor: pointer;
        }
        .resend-btn.active:hover {
          text-decoration: underline;
        }
        .spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
        </>
    )
}

export default OTPVerify
