import { useState } from 'react'
import { useAppData } from '../context/useAppData.js'

/* ============================================================
   JOB TRACKER PAGE  (/jobs)
   Add, edit (inline) and delete job applications.
   ============================================================ */
function JobTracker() {
  const {
    applications,
    addApplication,
    updateApplication,
    deleteApplication,
    error,
    loading,
  } = useAppData()

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState({})

  /* Add a new application from the form */
  async function handleAddApplication(event) {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)

    const newApplication = {
      title: data.get('title'),
      company: data.get('company'),
      date: data.get('date'),
      status: data.get('status')
    }

    const created = await addApplication(newApplication)
    if (!created) return
    form.reset()
    setShowForm(false)
  }

  async function handleDeleteApplication(id) {
    await deleteApplication(id)
  }

  /* Start inline editing: copy the row's values into the draft */
  function startEdit(app) {
    setEditingId(app.id)
    setEditData({
      title: app.title,
      company: app.company,
      date: app.date,
      status: app.status
    })
  }

  /* Update the draft as the user types */
  function handleEditChange(event) {
    setEditData({ ...editData, [event.target.name]: event.target.value })
  }

  /* Save the draft (blank title/company is rejected) */
  async function saveEdit(id) {
    if (editData.title.trim() === '' || editData.company.trim() === '') return

    if (await updateApplication(id, editData)) setEditingId(null)
  }

  /* Throw away the draft */
  function cancelEdit() {
    setEditingId(null)
  }

  return (
    <>
      <section className="welcome">
        <h2>Job Tracker</h2>
        <p>Keep track of every job you have applied for and update its status.</p>
      </section>

      <section className="dashboard-section">
        <h2>My Job Applications</h2>
        {error && <p role="alert">{error}</p>}
        {loading && <p>Loading your saved applications...</p>}

        <button className="button" onClick={() => setShowForm(!showForm)}>
          + Add Application
        </button>

        {/* ----- Add Application form ----- */}
        {showForm && (
          <form className="dashboard-form" onSubmit={handleAddApplication}>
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

            <div className="form-actions">
              <button type="submit" className="button">
                Save Application
              </button>
            </div>
          </form>
        )}

        {/* ----- Applications table ----- */}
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
              {applications.map(app => (
                <tr key={app.id}>
                  {editingId === app.id ? (
                    /* ----- Row in EDIT mode ----- */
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
                    /* ----- Row in NORMAL mode ----- */
                    <>
                      <td>{app.title}</td>
                      <td>{app.company}</td>
                      <td>{app.date}</td>
                      <td>{app.status}</td>
                      <td>
                        <button onClick={() => startEdit(app)}>Edit</button>
                        {' '}
                        <button onClick={() => handleDeleteApplication(app.id)}>Delete</button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Message shown when there are no applications */}
        {applications.length === 0 && (
          <p className="empty-state">
            No applications yet. Click "+ Add Application" to track your first one.
          </p>
        )}
      </section>
    </>
  )
}

export default JobTracker