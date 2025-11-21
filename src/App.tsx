import { useState } from 'react'
import './index.css'

type Message = {
    role: 'user' | 'ai'
    text: string
    sources?: { title: string; url: string }[]
}

function App() {
    const [messages, setMessages] = useState<Message[]>([])
    const [input, setInput] = useState('')
    const [role, setRole] = useState('Tutor')
    const [loading, setLoading] = useState(false)

    const handleSend = async (preset?: string) => {
        const textToSend = preset ? input || '(No input provided)' : input
        if (!textToSend.trim()) return

        const userMsg: Message = { role: 'user', text: textToSend }
        if (preset) {
            userMsg.text += ` [${preset}]`
        }

        setMessages(prev => [...prev, userMsg])
        setInput('')
        setLoading(true)

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userInput: textToSend,
                    role: role,
                    preset: preset
                })
            })

            const data = await res.json()

            if (data.error) {
                setMessages(prev => [...prev, { role: 'ai', text: `Error: ${data.error}` }])
            } else {
                setMessages(prev => [...prev, {
                    role: 'ai',
                    text: data.message,
                    sources: data.sources
                }])
            }
        } catch (err) {
            setMessages(prev => [...prev, { role: 'ai', text: 'Error connecting to server.' }])
        } finally {
            setLoading(false)
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSend()
        }
    }

    return (
        <div className="App">
            <h1>Conversational UI Lab</h1>

            <div className="controls">
                <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="role-select"
                >
                    <option value="Tutor">Tutor</option>
                    <option value="Critic">Critic</option>
                    <option value="Coach">Coach</option>
                </select>
            </div>

            <div className="chat-container">
                <div className="messages">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`message ${msg.role}`}>
                            <div>{msg.text}</div>
                            {msg.sources && msg.sources.length > 0 && (
                                <div className="sources">
                                    <strong>Sources:</strong>
                                    {msg.sources.map((s, i) => (
                                        <a key={i} href={s.url} target="_blank" rel="noreferrer" className="source-link">
                                            {s.title}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                    {loading && <div className="message ai">Thinking...</div>}
                </div>

                <div className="input-area">
                    <div className="controls">
                        <button
                            className="preset-btn"
                            onClick={() => handleSend('Explain like I\'m 5')}
                            disabled={loading}
                            title="Simplify the explanation"
                        >
                            🧒 ELI5
                        </button>
                        <button
                            className="preset-btn"
                            onClick={() => handleSend('Summarize in 3 bullets')}
                            disabled={loading}
                            title="Get a concise summary"
                        >
                            📝 Summarize
                        </button>
                        <button
                            className="preset-btn"
                            onClick={() => handleSend('Give me step-by-step instructions')}
                            disabled={loading}
                            title="Get detailed steps"
                        >
                            📋 Step-by-Step
                        </button>
                        <button
                            className="preset-btn"
                            onClick={() => handleSend('Explain with examples')}
                            disabled={loading}
                            title="Learn with examples"
                        >
                            💡 Examples
                        </button>
                        <button
                            className="preset-btn"
                            onClick={() => handleSend('Compare pros and cons')}
                            disabled={loading}
                            title="See advantages and disadvantages"
                        >
                            ⚖️ Pros & Cons
                        </button>
                    </div>

                    <div className="input-row">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder={`Ask the ${role}...`}
                            disabled={loading}
                        />
                        <button onClick={() => handleSend()} disabled={loading}>
                            {loading ? '⏳' : '📤'} Send
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default App
