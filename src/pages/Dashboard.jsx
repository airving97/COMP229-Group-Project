import { Link } from 'react-router-dom'
import { useAppData } from '../context/AppDataContext.jsx'

function Dashboard() {
  const { applications, appointments } = useAppData()

  return (
    <>
      <section className="welcome">
        <h2>Welcome to Your Dashboard!</h2>
        <p>Manage your job applications and appointments in one place.</p>
      </section>

      <section className="overview">
        <Link to="/jobs" className="overview-card">
          <span className="overview-number">{applications.length}</span>
          <h3>Job Applications</h3>
          <p>Track the jobs you have applied for.</p>
          <span className="overview-link">Open Job Tracker</span>
        </Link>

        <Link to="/appointments" className="overview-card">
          <span className="overview-number">{appointments.length}</span>
          <h3>Appointments</h3>
          <p>Book and manage your career appointments.</p>
          <span className="overview-link">Open Appointments</span>
        </Link>
      </section>
    </>
  )
}
)}

export default Dashboard