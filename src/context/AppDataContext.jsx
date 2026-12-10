import { useCallback, useEffect, useRef, useState } from 'react'
import { apiRequest } from '../api.js'
import { AppDataContext } from './appData.js'

const SAMPLE_APPLICATIONS = [
  { id: 1, title: 'Software Developer', company: 'Google', date: '2026-11-01', status: 'Under Review' },
  { id: 2, title: 'Web Developer Intern', company: 'Microsoft', date: '2026-11-02', status: 'Interview' },
  { id: 3, title: 'Junior Programmer', company: 'Amazon', date: '2026-11-03', status: 'Applied' },
]
const APPLICATION_FIELDS = ['title', 'company', 'date', 'status']
const APPOINTMENT_FIELDS = ['type', 'date', 'time', 'location']

function load(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Browser storage can be unavailable in private browsing.
  }
}

async function syncLegacyRecords(path, records, savedRecords, fields) {
  const merged = [...savedRecords]

  for (const record of records) {
    const values = Object.fromEntries(fields.map(field => [field, record[field]]))
    if (fields.some(field => typeof values[field] !== 'string' || !values[field].trim())) {
      throw new Error('A saved browser record is incomplete. It was kept on this device.')
    }

    const exists = merged.some(saved => fields.every(field => saved[field] === values[field]))
    if (!exists) {
      merged.push(await apiRequest(path, { method: 'POST', body: values }))
    }
  }

  return merged
}

export function AppDataProvider({ children }) {
  const [applications, setApplications] = useState(() =>
    load('careerconnect_applications', SAMPLE_APPLICATIONS)
  )
  const [appointments, setAppointments] = useState(() =>
    load('careerconnect_appointments', [])
  )
  const applicationsRef = useRef(applications)
  const appointmentsRef = useRef(appointments)
  const [token, setToken] = useState(() => localStorage.getItem('careerconnect_token') || '')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('careerconnect_token')))
  const [error, setError] = useState('')

  const replaceApplications = useCallback((next) => {
    applicationsRef.current = next
    setApplications(next)
    if (!token) save('careerconnect_applications', next)
  }, [token])

  const replaceAppointments = useCallback((next) => {
    appointmentsRef.current = next
    setAppointments(next)
    if (!token) save('careerconnect_appointments', next)
  }, [token])

  function clearInvalidSession(requestError) {
    setError(requestError.message)
    if (requestError.status === 401) {
      localStorage.removeItem('careerconnect_token')
      setToken('')
      setUser(null)
    }
  }

  function addLocalRecord(storageKey, recordsRef, setRecords, values) {
    const record = { ...values, id: Date.now() }
    const next = [...recordsRef.current, record]
    recordsRef.current = next
    setRecords(next)
    save(storageKey, next)
    return record
  }

  useEffect(() => {
    if (!token) return undefined

    let active = true
    Promise.all([
      apiRequest('/auth/profile'),
      apiRequest('/jobs'),
      apiRequest('/appointments'),
    ])
      .then(async ([profile, savedApplications, savedAppointments]) => {
        const legacyApplications = load('careerconnect_applications', [])
          .filter(application => !SAMPLE_APPLICATIONS.some(sample =>
            APPLICATION_FIELDS.every(field => sample[field] === application[field])
          ))
        const legacyAppointments = load('careerconnect_appointments', [])
        const mergedApplications = await syncLegacyRecords(
          '/jobs',
          legacyApplications,
          savedApplications,
          APPLICATION_FIELDS
        )
        const mergedAppointments = await syncLegacyRecords(
          '/appointments',
          legacyAppointments,
          savedAppointments,
          APPOINTMENT_FIELDS
        )
        if (!active) return

        localStorage.removeItem('careerconnect_applications')
        localStorage.removeItem('careerconnect_appointments')
        setUser(profile.user)
        replaceApplications(mergedApplications)
        replaceAppointments(mergedAppointments)
      })
      .catch(requestError => {
        if (!active) return
        clearInvalidSession(requestError)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [token, replaceApplications, replaceAppointments])

  useEffect(() => {
    if (!token) {
      save('careerconnect_applications', applications)
      save('careerconnect_appointments', appointments)
    }
  }, [applications, appointments, token])

  async function beginSession(path, body) {
    setError('')
    setLoading(true)
    let authenticated = false
    try {
      const session = await apiRequest(path, { method: 'POST', body })
      localStorage.setItem('careerconnect_token', session.token)
      setToken(session.token)
      setUser(session.user)
      authenticated = true
      return true
    } catch (requestError) {
      setError(requestError.message)
      return false
    } finally {
      if (!authenticated) setLoading(false)
    }
  }

  function login({ email, password }) {
    return beginSession('/auth/login', { email, password })
  }

  function register({ firstName, lastName, email, password }) {
    return beginSession('/auth/register', {
      name: `${firstName.trim()} ${lastName.trim()}`,
      email,
      password,
    })
  }

  function logout() {
    localStorage.removeItem('careerconnect_token')
    setToken('')
    setUser(null)
    setApplications(load('careerconnect_applications', SAMPLE_APPLICATIONS))
    setAppointments(load('careerconnect_appointments', []))
    applicationsRef.current = load('careerconnect_applications', SAMPLE_APPLICATIONS)
    appointmentsRef.current = load('careerconnect_appointments', [])
    setLoading(false)
    setError('')
  }

  async function addApplication(values) {
    setError('')
    if (!token) {
      return addLocalRecord('careerconnect_applications', applicationsRef, setApplications, values)
    }
    try {
      const application = await apiRequest('/jobs', { method: 'POST', body: values })
      replaceApplications([...applicationsRef.current, application])
      return application
    } catch (requestError) {
      clearInvalidSession(requestError)
      return addLocalRecord('careerconnect_applications', applicationsRef, setApplications, values)
    }
  }

  async function updateApplication(id, values) {
    setError('')
    if (!token) {
      replaceApplications(applicationsRef.current.map(item =>
        item.id === id ? { ...item, ...values } : item
      ))
      return true
    }
    try {
      const application = await apiRequest(`/jobs/${id}`, { method: 'PUT', body: values })
      replaceApplications(applicationsRef.current.map(item =>
        item.id === id ? application : item
      ))
      return true
    } catch (requestError) {
      clearInvalidSession(requestError)
      return false
    }
  }

  async function deleteApplication(id) {
    setError('')
    if (token) {
      try {
        await apiRequest(`/jobs/${id}`, { method: 'DELETE' })
      } catch (requestError) {
        clearInvalidSession(requestError)
        return false
      }
    }
    replaceApplications(applicationsRef.current.filter(item => item.id !== id))
    return true
  }

  async function addAppointment(values) {
    setError('')
    if (!token) {
      return addLocalRecord('careerconnect_appointments', appointmentsRef, setAppointments, values)
    }
    try {
      const appointment = await apiRequest('/appointments', { method: 'POST', body: values })
      replaceAppointments([...appointmentsRef.current, appointment])
      return appointment
    } catch (requestError) {
      clearInvalidSession(requestError)
      return addLocalRecord('careerconnect_appointments', appointmentsRef, setAppointments, values)
    }
  }

  async function updateAppointment(id, values) {
    setError('')
    if (!token) {
      replaceAppointments(appointmentsRef.current.map(item =>
        item.id === id ? { ...item, ...values } : item
      ))
      return true
    }
    try {
      const appointment = await apiRequest(`/appointments/${id}`, { method: 'PUT', body: values })
      replaceAppointments(appointmentsRef.current.map(item =>
        item.id === id ? appointment : item
      ))
      return true
    } catch (requestError) {
      clearInvalidSession(requestError)
      return false
    }
  }

  async function deleteAppointment(id) {
    setError('')
    if (token) {
      try {
        await apiRequest(`/appointments/${id}`, { method: 'DELETE' })
      } catch (requestError) {
        clearInvalidSession(requestError)
        return false
      }
    }
    replaceAppointments(appointmentsRef.current.filter(item => item.id !== id))
    return true
  }

  return (
    <AppDataContext.Provider
      value={{
        applications,
        appointments,
        addApplication,
        updateApplication,
        deleteApplication,
        addAppointment,
        updateAppointment,
        deleteAppointment,
        login,
        register,
        logout,
        user,
        isAuthenticated: Boolean(token),
        loading,
        error,
      }}
    >
      {children}
    </AppDataContext.Provider>
  )
}

