import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Sparkles, Lightbulb, TrendingUp, GraduationCap, Briefcase, RefreshCw } from 'lucide-react'
import api from '../services/api'
import './AIAssistant.css'

const AIAssistant = () => {
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', content: "Hello! I'm your AI Career & Finance Assistant powered by **Gemini AI**. I can help you with:\n\n• **Career guidance** and skill recommendations\n• **Job suggestions** based on your skills\n• **Investment advice** tailored to your profile\n• **Learning path** recommendations\n\nHow can I help you today?", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ])
    const [input, setInput] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const [sessionId] = useState(() => 'session_' + Date.now() + '_' + Math.random().toString(36).slice(2))
    const messagesEndRef = useRef(null)

    const quickActions = [
        { label: 'What should I learn next?', icon: GraduationCap },
        { label: 'Find jobs for my skills', icon: Briefcase },
        { label: 'Investment recommendations', icon: TrendingUp },
        { label: 'Career growth tips', icon: Lightbulb },
    ]

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const handleSend = async (text = input) => {
        if (!text.trim() || isTyping) return

        const userMessage = { id: Date.now(), type: 'user', content: text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
        setMessages(prev => [...prev, userMessage])
        setInput('')
        setIsTyping(true)

        try {
            const { data } = await api.post('/ai/chat', {
                message: text,
                sessionId
            })

            if (data.success) {
                setMessages(prev => [...prev, {
                    id: Date.now(),
                    type: 'bot',
                    content: data.response,
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }])
            } else {
                throw new Error(data.message)
            }
        } catch (error) {
            setMessages(prev => [...prev, {
                id: Date.now(),
                type: 'bot',
                content: "⚠️ Sorry, I couldn't process your request right now. Please make sure the backend server is running and try again.",
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }])
            console.error('AI Error:', error)
        } finally {
            setIsTyping(false)
        }
    }

    const handleQuickAction = (action) => {
        handleSend(action.label)
    }

    const handleClearChat = async () => {
        try {
            await api.post('/ai/clear', { sessionId })
        } catch (e) {
            // ignore
        }
        setMessages([
            { id: Date.now(), type: 'bot', content: "Chat cleared! How can I help you today?", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
        ])
    }

    return (
        <div className="ai-assistant-page">
            <div className="chat-container">
                {/* Header */}
                <div className="chat-header">
                    <div className="assistant-info">
                        <div className="assistant-avatar">
                            <Bot size={24} />
                            <span className="status-dot"></span>
                        </div>
                        <div>
                            <h2>AI Career Assistant</h2>
                            <span className="status-text">Online • Powered by Gemini AI</span>
                        </div>
                    </div>
                    <button className="refresh-btn" onClick={handleClearChat} title="Clear chat"><RefreshCw size={18} /></button>
                </div>

                {/* Messages */}
                <div className="messages-container">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`message ${msg.type}`}>
                            <div className="message-avatar">
                                {msg.type === 'bot' ? <Bot size={18} /> : <User size={18} />}
                            </div>
                            <div className="message-content">
                                <div className="message-bubble" dangerouslySetInnerHTML={{ __html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>') }}></div>
                                <span className="message-time">{msg.time}</span>
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div className="message bot">
                            <div className="message-avatar"><Bot size={18} /></div>
                            <div className="message-content">
                                <div className="typing-indicator">
                                    <span></span><span></span><span></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Quick Actions */}
                <div className="quick-actions">
                    {quickActions.map((action, idx) => (
                        <button key={idx} className="quick-action-btn" onClick={() => handleQuickAction(action)} disabled={isTyping}>
                            <action.icon size={14} />
                            {action.label}
                        </button>
                    ))}
                </div>

                {/* Input */}
                <form className="chat-input" onSubmit={(e) => { e.preventDefault(); handleSend(); }}>
                    <input type="text" placeholder="Ask me anything about your career, learning, or investments..." value={input} onChange={(e) => setInput(e.target.value)} disabled={isTyping} />
                    <button type="submit" disabled={!input.trim() || isTyping}>
                        <Send size={20} />
                    </button>
                </form>
            </div>

            {/* Sidebar */}
            <div className="ai-sidebar">
                <div className="sidebar-card">
                    <div className="card-header"><Sparkles size={18} /><h3>AI Insights</h3></div>
                    <div className="insight-item">
                        <span className="insight-label">Skill Match Score</span>
                        <span className="insight-value">85%</span>
                    </div>
                    <div className="insight-item">
                        <span className="insight-label">Earning Potential</span>
                        <span className="insight-value positive">+40%</span>
                    </div>
                    <div className="insight-item">
                        <span className="insight-label">Investment Health</span>
                        <span className="insight-value">Good</span>
                    </div>
                </div>
                <div className="sidebar-card tips">
                    <h3>💡 Pro Tip</h3>
                    <p>Ask the AI to create a personalized learning roadmap based on your current skills and career goals!</p>
                </div>
            </div>
        </div>
    )
}

export default AIAssistant
