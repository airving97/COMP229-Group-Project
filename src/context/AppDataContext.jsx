import { createContext, useContext, useEffect, useState } from 'react'

/* ============================================================
   SHARED DATA
   Job applications and appointments live here so they are kept
   when the user moves between the Job Tracker and Appointments
   pages. They are also saved in the browser (localStorage), so
   they survive a refresh until the MongoDB backend is connected.
   ============================================================ */

const AppDataContext = createContext(null)

const SAMPLE_APPLICATIONS = [
  { id: 1, title: 'Software Developer', company: 'Google', date: '2026-11-01', status: 'Under Review' },
  { id: 2, title: 'Web Developer Intern', company: 'Microsoft', date: '2026-11-02', status: 'Interview' },
  { id: 3, title: 'Junior Programmer', company: 'Amazon', date: '2026-11-03', status: 'Applied' }
]

/* Read saved data, or use the fallback if nothing is saved */
function load(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

/* Save data (ignore errors, e.g. private browsing) */
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* nothing to do */
  }
}

export function AppDataProvider({ children }) {
  const [applications, setApplications] = useState(() =>
    load('careerconnect_applications', SAMPLE_APPLICATIONS)
  )
  const [appointments, setAppointments] = useState(() =>
    load('careerconnect_appointments', [])
  )

  useEffect(() => save('careerconnect_applications', applications), [applications])
  useEffect(() => save('careerconnect_appointments', appointments), [appointments])

  return (
    <AppDataContext.Provider
      value={{ applications, setApplications, appointments, setAppointments }}
    >
      {children}
    </AppDataContext.Provider>
  )
}

export function useAppData() {
  return useContext(AppDataContext)
}

