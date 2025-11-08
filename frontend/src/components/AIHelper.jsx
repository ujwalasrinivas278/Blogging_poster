import { useState } from 'react'
import axios from 'axios'
import './AIHelper.css'

const AIHelper = () => {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([{ role:'ai', content:'Hi! Ask me anything about your notes, tasks, or ideas.' }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const send = async () => {
    if (!input.trim() || loading) return
    const userMsg = { role: 'user', content: input.trim() }
    setMessages(prev => [...prev, userMsg])
    setInput(''); setLoading(true)
    try {
      const res = await axios.post('/ai/chat', { message: userMsg.content, history: messages })
      const aiText = res.data.reply || 'Sorry, I could not generate a response.'
      setMessages(prev => [...prev, { role:'ai', content: aiText }])
    } catch (e) {
      setMessages(prev => [...prev, { role:'ai', content: 'Error contacting AI service.' }])
    }
    setLoading(false)
  }

  return (
    <>
      <button className="ai-fab" aria-label="AI Assistant" onClick={()=>setOpen(!open)}>🤖</button>
      {open && (
        <div className="ai-panel">
          <div className="ai-header">AI Assistant</div>
          <div className="ai-body">
            {messages.map((m, i) => (
              <div key={i} className={`ai-msg ${m.role}`}>{m.content}</div>
            ))}
          </div>
          <div className="ai-input">
            <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Type a question..." onKeyDown={(e)=>{ if(e.key==='Enter') send() }} />
            <button onClick={send} disabled={loading}>{loading ? '...' : 'Send'}</button>
          </div>
        </div>
      )}
    </>
  )
}

export default AIHelper
