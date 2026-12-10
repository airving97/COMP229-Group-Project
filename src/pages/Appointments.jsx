import { useState } from 'react'
import { useAppData } from '../context/AppDataContext.jsx'
import SelectOrType from '../components/SelectOrType.jsx'


const TYPE_OPTIONS = [
  'Career Counselling',
  'Resume Review',
  'Interview Preparation'
]

const LOCATION_OPTIONS = ['Online', 'In-Person']

const TODAY = new Date().toLocaleDateString('en-CA')


function Appointments() {
  const { appointments, setAppointments } = useAppData()

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState({})


  const [newType, setNewType] = useState(TYPE_OPTIONS[0])
  const [newLocation, setNewLocation] = useState(LOCATION_OPTIONS[0])

  /* Book a new appointment from the form */
  function addAppointment(event) {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)

    /* Reject blank type/location (e.g. "Other" chosen but nothing typed) */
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
    setShowForm(false)
  }

  /* Start inline editing: copy the row's values into the draft */
  function startEdit(app) {
    setEditingId(app.id)
    setEditData({
      type: app.type,
      date: app.date,
      time: app.time,
      location: app.location
    })
  }

  /* Update the draft as the user types (date and time inputs) */
  function handleEditChange(event) {
    setEditData({ ...editData, [event.target.name]: event.target.value })
  }

  /* Save the draft. The blank checks run FIRST so nothing bad is saved */
  function saveEdit(id) {
    if (!editData.date || !editData.time) return
    if (editData.type.trim() === '' || editData.location.trim() === '') return

    setAppointments(appointments.map(item =>
      item.id === id ? { ...item, ...editData } : item
    ))
    setEditingId(null)
  }

  /* Throw away the draft */
  function cancelEdit() {
    setEditingId(null)
  }

  /* Remove an appointment */
  function deleteAppointment(id) {
    setAppointments(appointments.filter(app => app.id !== id))
  }

  return (
    <>
      <section className="welcome">
        <h2>Appointments</h2>
        <p>Book career counselling, resume reviews and interview preparation sessions.</p>
      </section>

      <section className="dashboard-section">
        <h2>My Appointments</h2>

        <button className="button" onClick={() => setShowForm(!showForm)}>
          + Book Appointment
        </button>

        {/* ----- Book Appointment form ----- */}
        {showForm && (
          <form className="dashboard-form" onSubmit={addAppointment}>
            <h3>Book an Appointment</h3>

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

            <div className="form-field">
              <label htmlFor="location">Location</label>
              <SelectOrType
                id="location"
                options={LOCATION_OPTIONS}
                value={newLocation}
                onChange={setNewLocation}
                placeholder="Type your location"
              />
            </div>

            <div className="form-field">
              <label htmlFor="date">Date</label>
              <input id="date" name="date" type="date" min={TODAY} required />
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

        {/* ----- Appointments table ----- */}
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Appointment</th>
                <th>Date</th>
                <th>Time</th>
                <th>Location</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {appointments.map(app => (
                <tr key={app.id}>
                  {editingId === app.id ? (
                    /* ----- Row in EDIT mode ----- */
                    <>
                      <td>
                        <SelectOrType
                          options={TYPE_OPTIONS}
                          className="inline-input"
                          value={editData.type}
                          onChange={val => setEditData({ ...editData, type: val })}
                          placeholder="Type your appointment type"
                        />
                      </td>
                      <td>
                        <input
                          className="inline-input"
                          name="date"
                          type="date"
                          min={TODAY}
                          value={editData.date}
                          onChange={handleEditChange}
                        />
                      </td>
                      <td>
                        <input
                          className="inline-input"
                          name="time"
                          type="time"
                          value={editData.time}
                          onChange={handleEditChange}
                        />
                      </td>
                      <td>
                        <SelectOrType
                          options={LOCATION_OPTIONS}
                          className="inline-input"
                          value={editData.location}
                          onChange={val => setEditData({ ...editData, location: val })}
                          placeholder="Type your location"
                        />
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
                      <td>{app.type}</td>
                      <td>{app.date}</td>
                      <td>{app.time}</td>
                      <td>{app.location}</td>
                      <td>
                        <button onClick={() => startEdit(app)}>Edit</button>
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

        {/* Message shown when there are no appointments */}
        {appointments.length === 0 && (
          <p className="empty-state">
            No appointments yet. Click "+ Book Appointment" to schedule one.
          </p>
        )}
      </section>
    </>
  )
}

export default Appointments