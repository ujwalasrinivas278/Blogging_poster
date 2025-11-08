import { useEffect, useState } from 'react'
import axios from 'axios'
import './Dashboard.css'

const Templates = () => {
  const [templates, setTemplates] = useState([])
  const [name, setName] = useState('')
  const [content, setContent] = useState('')

  const load = async () => {
    const res = await axios.get('/api/templates')
    setTemplates(res.data)
  }
  useEffect(() => { load() }, [])

  const add = async (e) => {
    e.preventDefault()
    if (!name.trim()) return
    await axios.post('/api/templates', { name, content })
    setName(''); setContent('')
    load()
  }

  return (
    <div className="dashboard-app" style={{gridTemplateColumns:'1fr'}}>
      <main className="notes-column">
        <div className="notes-header">
          <h3>Templates</h3>
        </div>
        <form onSubmit={add} style={{display:'flex', flexDirection:'column', gap:8, marginBottom:12}}>
          <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Template name" className="form-input" />
          <textarea value={content} onChange={(e)=>setContent(e.target.value)} placeholder="Template content" rows={4} className="form-input"></textarea>
          <div><button className="btn btn-primary">Add</button></div>
        </form>
        <div className="notes-list">
          {templates.map(t => (
            <div key={t._id} className="note-card">
              <h4>{t.name}</h4>
              <p className="snippet">{t.content?.slice(0,140)}</p>
              <div className="note-meta"><span>{new Date(t.updatedAt).toLocaleString()}</span></div>
            </div>
          ))}
          {templates.length===0 && <div className="empty-list">No templates yet.</div>}
        </div>
      </main>
    </div>
  )
}

export default Templates
