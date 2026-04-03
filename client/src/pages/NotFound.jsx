import { Link } from 'react-router-dom'
import { Home, ArrowLeft, SearchX } from 'lucide-react'

const NotFound = () => {
    return (
        <div className="not-found-page">
            <div className="not-found-content">
                <div className="not-found-icon">
                    <SearchX size={80} />
                </div>
                <h1>404</h1>
                <h2>Page Not Found</h2>
                <p>The page you're looking for doesn't exist or has been moved.</p>
                <div className="not-found-actions">
                    <Link to="/dashboard" className="btn btn-primary">
                        <Home size={18} />
                        Go to Dashboard
                    </Link>
                    <button onClick={() => window.history.back()} className="btn btn-secondary">
                        <ArrowLeft size={18} />
                        Go Back
                    </button>
                </div>
            </div>

            <style>{`
                .not-found-page {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: var(--bg-primary, #0f172a);
                    padding: 2rem;
                }
                .not-found-content {
                    text-align: center;
                    max-width: 480px;
                }
                .not-found-icon {
                    color: #6366f1;
                    margin-bottom: 1.5rem;
                    opacity: 0.7;
                }
                .not-found-content h1 {
                    font-size: 6rem;
                    font-weight: 800;
                    background: linear-gradient(135deg, #6366f1, #8b5cf6);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    line-height: 1;
                    margin: 0;
                }
                .not-found-content h2 {
                    font-size: 1.5rem;
                    color: #e2e8f0;
                    margin: 0.5rem 0 1rem;
                }
                .not-found-content p {
                    color: #94a3b8;
                    margin-bottom: 2rem;
                    font-size: 1.05rem;
                }
                .not-found-actions {
                    display: flex;
                    gap: 1rem;
                    justify-content: center;
                    flex-wrap: wrap;
                }
                .not-found-actions .btn {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 0.75rem 1.5rem;
                    border-radius: 12px;
                    font-weight: 600;
                    text-decoration: none;
                    cursor: pointer;
                    font-size: 0.95rem;
                    border: none;
                    transition: all 0.2s;
                }
                .not-found-actions .btn-primary {
                    background: linear-gradient(135deg, #6366f1, #8b5cf6);
                    color: white;
                }
                .not-found-actions .btn-primary:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);
                }
                .not-found-actions .btn-secondary {
                    background: #1e293b;
                    color: #94a3b8;
                    border: 1px solid #334155;
                }
                .not-found-actions .btn-secondary:hover {
                    background: #334155;
                    color: #e2e8f0;
                }
            `}</style>
        </div>
    )
}

export default NotFound
