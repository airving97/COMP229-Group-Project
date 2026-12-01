
import { useState } from 'react'
import { Link } from 'react-router-dom'
const TYPE_OPTIONS = [
  'Career Counselling',
  'Resume Review',
  'Interview Preparation'
]

const LOCATION_OPTIONS = ['Online', 'In-Person']

function SelectOrType({ id, options, value, onChange, className, placeholder }) {
  const isPreset = options.includes(value)

  return (
    <>
      <select
        id={id}
        className={className}
        value={isPreset ? value : 'Other'}
        onChange={e => onChange(e.target.value === 'Other' ? '' : e.target.value)}
      >
        {options.map(option => (
          <option key={option} value={option}>{option}</option>
        ))}
        <option value="Other">Other (type your own)</option>
      </select>

      {!isPreset && (
        <input
          type="text"
          className={`${className || ''} extra-input`}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          required
        />
      )}
    </>
  )
}

function Dashboard() {
  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState({})
  const [editingApptId, setEditingApptId] = useState(null)
  const [editApptData, setEditApptData] = useState({})
  const [newType, setNewType] = useState(TYPE_OPTIONS[0])
  useState(LOCATION_OPTIONS[0])

  const [applications, setApplications] = useState([
    {
      id: 1,
      title: 'Software Developer',
      company: 'Google',
      date: '2026-11-01',
      status: 'Under Review'
    },
    {
      id: 2,
      title: 'Web Developer Intern',
      company: 'Microsoft',
      date: '2026-11-02',
      status: 'Interview'
    },
    {
      id: 3,
      title: 'Junior Programmer',
      company: 'Amazon',
      date: '2026-11-03',
      status: 'Applied'
    }
  ])

  const [appointments, setAppointments] = useState([])
  const [showApplicationForm, setShowApplicationForm] = useState(false)
  const [showAppointmentForm, setShowAppointmentForm] = useState(false)

  function addApplication(event) {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)

    const newApplication = {
      id: Date.now(),
      title: data.get('title'),
      company: data.get('company'),
      date: data.get('date'),
      status: data.get('status')
    }

    setApplications([...applications, newApplication])
    form.reset()
    setShowApplicationForm(false)
  }

  function deleteApplication(id) {
    setApplications(applications.filter(app => app.id !== id))
  }

  function startEdit(app) {
    setEditingId(app.id)
    setEditData({
      title: app.title,
      company: app.company,
      date: app.date,
      status: app.status
    })
  }

  function handleEditChange(event) {
    setEditData({ ...editData, [event.target.name]: event.target.value })
  }

  function saveEdit(id) {
    if (editData.title.trim() === '' || editData.company.trim() === '') return

    setApplications(applications.map(item =>
      item.id === id ? { ...item, ...editData } : item
    ))
    setEditingId(null)
  }

  function cancelEdit() {
    setEditingId(null)
  }

  function addAppointment(event) {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)

    if (newType.trim() === '' || newLocation.trim() === '') return

    const newAppointment = {
      id: Date.now(),
      type: newType.trim(),
      date: data.get('date'),
      time: data.get('time'),
      location: newLocation.trim()
    }

    setAppointments([...appointments, newAppointment])
    form.reset()
    setNewType(TYPE_OPTIONS[0])
    setNewLocation(LOCATION_OPTIONS[0])
    setShowAppointmentForm(false)
  }

  function startEditAppointment(app) {
    setEditingApptId(app.id)
    setEditApptData({
      type: app.type,
      date: app.date,
      time: app.time,
      location: app.location
    })
  }

  function handleApptEditChange(event) {
    setEditApptData({ ...editApptData, [event.target.name]: event.target.value })
  }

  function saveAppointmentEdit(id) {
    if (!editApptData.date || !editApptData.time) return
    if (editApptData.type.trim() === '' || editApptData.location.trim() === '') return

    setAppointments(appointments.map(item =>
      item.id === id ? { ...item, ...editApptData } : item
    ))
    setEditingApptId(null)
  }

  function cancelAppointmentEdit() {
    setEditingApptId(null)
  }
  function deleteAppointment(id) {
    setAppointments(appointments.filter(app => app.id !== id))
  }

  return (
    <>
      <header>
        <div className="logo">
          Career<span>Connect</span>
        </div>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/login">Logout</Link>
        </nav>
      </header>

      <main>
        <section className="welcome">
          <h2>Welcome to Your Dashboard!</h2>
          <p>Manage your job applications and appointments in one place.</p>
        </section>

        {/* Job Applications */}
        <section className="dashboard-section">
          <h2>My Job Applications</h2>

          <button
            className="button"
            onClick={() => setShowApplicationForm(!showApplicationForm)}
          >
            + Add Application
          </button>

          {showApplicationForm && (
            <form className="dashboard-form" onSubmit={addApplication}>
              <h3>Add a Job Application</h3>

              <div className="form-field">
                <label htmlFor="title">Job Title</label>
                <input id="title" name="title" type="text" required />
              </div>

              <div className="form-field">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" type="text" required />
              </div>

              <div className="form-field">
                <label htmlFor="appDate">Date Applied</label>
                <input id="appDate" name="date" type="date" required />
              </div>

              <div className="form-field">
                <label htmlFor="status">Status</label>
                <select id="status" name="status">
                  <option>Applied</option>
                  <option>Under Review</option>
                  <option>Interview</option>
                  <option>Rejected</option>
                  <option>Accepted</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="type">Appointment Type</label>
                <SelectOrType
                  id="type"
                  options={TYPE_OPTIONS}
                  value={newType}
                  onChange={setNewType}
                  placeholder="Type your appointment type"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="button">
                  Save Application
                </button>
              </div>
            </form>
          )}

          <table>
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Company</th>
                <th>Date Applied</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {applications.map(app => (
                <tr key={app.id}>
                  {editingId === app.id ? (
                    <>
                      <td>
                        <input
                          className="inline-input"
                          name="title"
                          value={editData.title}
                          onChange={handleEditChange}
                        />
                      </td>
                      <td>
                        <input
                          className="inline-input"
                          name="company"
                          value={editData.company}
                          onChange={handleEditChange}
                        />
                      </td>
                      <td>
                        <input
                          className="inline-input"
                          name="date"
                          type="date"
                          value={editData.date}
                          onChange={handleEditChange}
                        />
                      </td>
                      <td>
                        <td>
                          <SelectOrType
                            options={TYPE_OPTIONS}
                            className="inline-input"
                            value={editApptData.type}
                            onChange={val => setEditApptData({ ...editApptData, type: val })}
                            placeholder="Type your appointment type"
                          />
                        </td>
                        <td>
                          <SelectOrType
                            options={LOCATION_OPTIONS}
                            className="inline-input"
                            value={editApptData.location}
                            onChange={val => setEditApptData({ ...editApptData, location: val })}
                            placeholder="Type your location"
                          />
                        </td>

                        <select
                          className="inline-input"
                          name="status"
                          value={editData.status}
                          onChange={handleEditChange}
                        >
                          <option>Applied</option>
                          <option>Under Review</option>
                          <option>Interview</option>
                          <option>Rejected</option>
                          <option>Accepted</option>
                        </select>
                      </td>
                      <td>
                        <button onClick={() => saveEdit(app.id)}>Save</button>
                        {' '}
                        <button onClick={cancelEdit}>Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{app.title}</td>
                      <td>{app.company}</td>
                      <td>{app.date}</td>
                      <td>{app.status}</td>
                      <td>
                        <button onClick={() => startEdit(app)}>Edit</button>
                        {' '}
                        <button onClick={() => deleteApplication(app.id)}>Delete</button>
                      </td>
                    </>
                  )}
                </tr>
              ))}

            </tbody>
          </table>
        </section>

        {/* Appointments */}
        <section className="dashboard-section">
          <h2>My Appointments</h2>

          <button
            className="button"
            onClick={() => setShowAppointmentForm(!showAppointmentForm)}
          >
            + Book Appointment
          </button>

          {showAppointmentForm && (
            <form className="dashboard-form" onSubmit={addAppointment}>
              <h3>Book an Appointment</h3>

              <div className="form-field">
                <label htmlFor="type">Appointment Type</label>
                <select id="type" name="type" required>
                  <option value="Career Counselling">Career Counselling</option>
                  <option value="Resume Review">Resume Review</option>
                  <option value="Interview Preparation">Interview Preparation</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="location">Location</label>
                <select id="location" name="location">
                  <option value="Online">Online</option>
                  <option value="Career Centre">Career Centre</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="date">Date</label>
                <input id="date" name="date" type="date" required />
              </div>

              <div className="form-field">
                <label htmlFor="time">Time</label>
                <input id="time" name="time" type="time" required />
              </div>

              <div className="form-actions">
                <button type="submit" className="button">
                  Confirm Booking
                </button>
              </div>
            </form>
          )}

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Date Applied</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {appointments.map(app => (
                  <tr key={app.id}>
                    {editingApptId === app.id ? (
                      <>
                        <td>









                          
                          <select
                            className="inline-input"
                            name="type"
                            value={editApptData.type}
                            onChange={handleApptEditChange}
                          >
                            <option value="Career Counselling">Career Counselling</option>
                            <option value="Resume Review">Resume Review</option>
                            <option value="Interview Preparation">Interview Preparation</option>
                          </select>
                        </td>
                        <td>
                          <input
                            className="inline-input"
                            name="date"
                            type="date"
                            value={editApptData.date}
                            onChange={handleApptEditChange}
                          />
                        </td>
                        <td>
                          <input
                            className="inline-input"
                            name="time"
                            type="time"
                            value={editApptData.time}
                            onChange={handleApptEditChange}
                          />
                        </td>
                        <td>
                          <select
                            className="inline-input"
                            name="location"
                            value={editApptData.location}
                            onChange={handleApptEditChange}
                          >
                            <option value="Online">Online</option>
                            <option value="Career Centre">Career Centre</option>
                          </select>
                        </td>
                        <td>
                          <button onClick={() => saveAppointmentEdit(app.id)}>Save</button>
                          {' '}
                          <button onClick={cancelAppointmentEdit}>Cancel</button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{app.type}</td>
                        <td>{app.date}</td>
                        <td>{app.time}</td>
                        <td>{app.location}</td>
                        <td>
                          <button onClick={() => startEditAppointment(app)}>Edit</button>
                          {' '}
                          <button onClick={() => deleteAppointment(app.id)}>Delete</button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {appointments.length === 0 && (
            <p className="empty-state">
              No appointments yet. Click "+ Book Appointment" to schedule one.
            </p>
          )}
        </section>
      </main>

      <footer>
        <p>© 2026 CareerConnect. All rights reserved.</p>
      </footer>
    </>
  )
}

export default Dashboard
