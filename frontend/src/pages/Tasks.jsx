import { useEffect, useState } from 'react'
import axios from 'axios'
import './Dashboard.css'

const Tasks = () => {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')

  const load = async () => {
    const res = await axios.get('/api/tasks')
    setTasks(res.data)
  }
  useEffect(() => { load() }, [])

  const add = async (e) => {
    e.preventDefault()
    if (!title.trim()) return
    await axios.post('/api/tasks', { title })
    setTitle('')
    load()
  }

  const toggle = async (task) => {
    const status = task.status === 'done' ? 'todo' : 'done'
    await axios.put(`/api/tasks/${task._id}`, { status })
    load()
  }

  return (
    <div className="dashboard-app" style={{gridTemplateColumns:'1fr'}}>
      <main className="notes-column">
        <div className="notes-header">
          <h3>Tasks</h3>
        </div>
        <form onSubmit={add} style={{display:'flex', gap:8, marginBottom:12}}>
          <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="New task..." className="form-input" style={{flex:1}} />
          <button className="btn btn-primary">Add</button>
        </form>
        <div className="notes-list">
          {tasks.map(t => (
            <div key={t._id} className={`note-card ${t.status==='done'?'selected':''}`}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <h4 style={{textDecoration:t.status==='done'?'line-through':'none'}}>{t.title}</h4>
                <button className="btn btn-outline" onClick={()=>toggle(t)}>{t.status==='done'?'Undo':'Done'}</button>
              </div>
            </div>
          ))}
          {tasks.length===0 && <div className="empty-list">No tasks yet.</div>}
        </div>
      </main>
    </div>
  )
}

export default Tasks
