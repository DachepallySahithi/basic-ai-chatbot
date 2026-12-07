
import { useState, useEffect, useRef } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import './App.css'

function createSessionId() {
  return crypto.randomUUID()
}

function App() {
  const [sessionId, setSessionId] = useState(() => createSessionId())

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! 👋 Welcome to my AI Chatbot. Ask me anything!'
    }
  ])

  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const messagesEndRef = useRef(null)

  // Automatically scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    })
  }, [messages, loading])

  // Send message to Spring Boot backend
  const sendMessage = async () => {
    const userMessage = input.trim()

    if (!userMessage || loading) return

    setMessages(prev => [
      ...prev,
      { role: 'user', content: userMessage }
    ])

    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat/message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userMessage,
          sessionId: sessionId
        })
      })

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`)
      }

      const data = await response.json()

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: data.reply
        }
      ])

    } catch (error) {
      console.error('Chat API error:', error)

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: 'Sorry, something went wrong. Please check whether the Spring Boot backend is running on port 8081.'
        }
      ])

    } finally {
      setLoading(false)
    }
  }

  // Send message when Enter is pressed
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      sendMessage()
    }
  }

  // Start a completely new conversation
  const newChat = () => {
    setSessionId(createSessionId())

    setMessages([
      {
        role: 'assistant',
        content: 'Hello! 👋 Welcome to my AI Chatbot. Ask me anything!'
      }
    ])

    setInput('')
  }

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>🤖 AI Chatbot</h2>

        <button
          className="new-chat-btn"
          onClick={newChat}
        >
          + New Chat
        </button>

        <div className="sidebar-info">
          <p>Powered by</p>
          <h3>Spring Boot + Gemini AI</h3>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="chat-container">

        {/* Header */}
        <header className="chat-header">
          <h2>AI Assistant</h2>
          <span>Online</span>
        </header>

        {/* Messages */}
        <section className="messages-container">

          {messages.map((message, index) => (
            <div
              key={index}
              className={`message-row ${message.role}`}
            >

              <div className="avatar">
                {message.role === 'user' ? '👤' : '🤖'}
              </div>

              <div className="message-bubble">

                {message.role === 'assistant' ? (
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {message.content}
                  </ReactMarkdown>
                ) : (
                  message.content
                )}

              </div>

            </div>
          ))}

          {/* Loading Indicator */}
          {loading && (
            <div className="message-row assistant">
              <div className="avatar">🤖</div>

              <div className="message-bubble typing">
                Thinking...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />

        </section>

        {/* Message Input */}
        <footer className="input-area">

          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything..."
            rows="1"
            disabled={loading}
          />

          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
          >
            Send ➤
          </button>

        </footer>

        <p className="footer-note">
          AI can make mistakes. Verify important information.
        </p>

      </main>

    </div>
  )
}

export default App
