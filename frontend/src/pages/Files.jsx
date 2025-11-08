import { useEffect, useState } from 'react'
import axios from 'axios'
import './Dashboard.css'

const Files = () => {
  const [items, setItems] = useState([])
  const [name, setName] = useState('')

  const load = async () => {
    const res = await axios.get('/api/files')
    setItems(res.data)
  }
  useEffect(() => { load() }, [])

  const add = async (e) => {
    e.preventDefault()
    if (!name.trim()) return
    await axios.post('/api/files', { filename: name })
    setName('')
    load()
  }

  return (
    <div className="dashboard-app" style={{gridTemplateColumns:'1fr'}}>
      <main className="notes-column">
        <div className="notes-header">
          <h3>Files</h3>
        </div>
        <form onSubmit={add} style={{display:'flex', gap:8, marginBottom:12}}>
          <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Add file name (metadata only)" className="form-input" style={{flex:1}} />
          <button className="btn btn-primary">Add</button>
        </form>
        <div className="notes-list">
          {items.map(it => (
            <div key={it._id} className="note-card">
              <h4>{it.filename}</h4>
              <div className="note-meta"><span>{new Date(it.updatedAt).toLocaleString()}</span></div>
            </div>
          ))}
          {items.length===0 && <div className="empty-list">No files yet.</div>}
        </div>
      </main>
    </div>
  )
}

export default Files
