const express = require('express')
const router = express.Router()
const OpenAI = require('openai')

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
})

const SYSTEM_PROMPT = `You are an AI Career & Finance Assistant for "Wealth2Skill", a platform that helps users learn skills, find freelance jobs, and invest wisely.

Your capabilities:
- Career guidance and skill recommendations
- Job suggestions based on user skills
- Investment advice (stocks, SIPs, IPOs)
- Learning path recommendations
- Financial planning tips

Rules:
- Be concise but helpful
- Use bullet points and bold text for readability
- Give actionable advice
- When discussing investments, always add a disclaimer
- Be encouraging and professional
- Format responses with markdown (bold, lists, etc.)
- Keep responses under 300 words unless the user asks for detail`

// Store chat histories in memory (per session)
const chatSessions = new Map()

router.post('/chat', async (req, res) => {
    try {
        const { message, sessionId } = req.body

        if (!message || !message.trim()) {
            return res.status(400).json({ success: false, message: 'Message is required' })
        }

        if (!process.env.OPENAI_API_KEY) {
            return res.status(500).json({ success: false, message: 'AI service not configured' })
        }

        // Get or create chat history
        let chatHistory = chatSessions.get(sessionId) || []

        // Build messages array with system prompt + history + new message
        const messages = [
            { role: 'system', content: SYSTEM_PROMPT },
            ...chatHistory,
            { role: 'user', content: message }
        ]

        const completion = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: messages,
            max_tokens: 1000,
            temperature: 0.7,
        })

        const response = completion.choices[0].message.content

        // Update chat history
        chatHistory.push(
            { role: 'user', content: message },
            { role: 'assistant', content: response }
        )

        // Keep only last 20 messages to avoid token limits
        if (chatHistory.length > 20) {
            chatHistory = chatHistory.slice(-20)
        }

        chatSessions.set(sessionId, chatHistory)

        res.json({ success: true, response })
    } catch (error) {
        console.error('AI Chat Error:', error.message)
        res.status(500).json({
            success: false,
            message: 'Failed to get AI response. Please try again.',
        })
    }
})

// Clear chat session
router.post('/clear', (req, res) => {
    const { sessionId } = req.body
    chatSessions.delete(sessionId)
    res.json({ success: true, message: 'Chat cleared' })
})

module.exports = router
