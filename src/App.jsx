import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { AppDataProvider } from './context/AppDataContext.jsx'
import Layout from './components/Layout.jsx'

import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import JobTracker from './pages/JobTracker.jsx'
import Appointments from './pages/Appointments.jsx'

function App() {
  return (
    <AppDataProvider>
      <BrowserRouter basename="/COMP229-Group-Project">
        <Routes>
          {/* Login and Register still have their own header/footer for now */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Pages that share the Layout (header + footer) */}
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/jobs" element={<JobTracker />} />
            <Route path="/appointments" element={<Appointments />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppDataProvider>
  )
}

export default App