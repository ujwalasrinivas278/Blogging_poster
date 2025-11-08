import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Home from './pages/Home'
import Blog from './pages/Blog'
import PostDetail from './pages/PostDetail'
import PostEditor from './pages/PostEditor'
import Dashboard from './pages/Dashboard'
import Tasks from './pages/Tasks'
import Files from './pages/Files'
import Templates from './pages/Templates'
import Login from './pages/Login'
import Register from './pages/Register'
import PrivateRoute from './components/PrivateRoute'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected routes with Navbar */}
            <Route path="/*" element={
              <PrivateRoute>
                <div>
                  <Navbar />
                  <Routes>
                    <Route path="/home" element={<Home />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/post/:slug" element={<PostDetail />} />
                    <Route path="/editor" element={<PostEditor />} />
                    <Route path="/editor/:id" element={<PostEditor />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/dashboard/tasks" element={<Tasks />} />
                    <Route path="/dashboard/files" element={<Files />} />
                    <Route path="/dashboard/templates" element={<Templates />} />
                  </Routes>
                </div>
              </PrivateRoute>
            } />
          </Routes>
          <Toaster position="top-right" />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App

