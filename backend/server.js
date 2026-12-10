const path = require('node:path')
require('dotenv').config({ path: path.join(__dirname, '.env') })

const cors = require('cors')
const express = require('express')
const connectDB = require('./config/db')
const appointmentRoutes = require('./routes/appointmentRoutes')
const authRoutes = require('./routes/authRoutes')
const jobApplicationRoutes = require('./routes/jobApplicationRoutes')

const app = express()

app.use(express.json({ limit: '1mb' }))

if (process.env.CLIENT_ORIGIN) {
  const allowedOrigins = process.env.CLIENT_ORIGIN.split(',').map(origin => origin.trim())
  app.use(cors({ origin: allowedOrigins }))
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/auth', authRoutes)
app.use('/api/jobs', jobApplicationRoutes)
app.use('/api/appointments', appointmentRoutes)

app.use('/api', (req, res) => {
  res.status(404).json({ message: 'API route not found.' })
})

if (process.env.NODE_ENV === 'production') {
  const frontendBuild = path.resolve(__dirname, '../docs')
  app.use(express.static(frontendBuild))
  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendBuild, 'index.html'))
  })
}

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error)

  if (error.name === 'ValidationError' || error.name === 'CastError' || error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: error.message })
  }

  console.error(`API request failed (${error.name}).`)
  return res.status(500).json({ message: 'An unexpected server error occurred.' })
})

async function startServer() {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET must be set before starting the API.')
  }

  const port = Number(process.env.PORT || 5000)
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be a valid TCP port.')
  }

  await connectDB()
  app.listen(port, () => {
    console.log(`CareerConnect API listening on port ${port}.`)
  })
}

if (require.main === module) {
  startServer().catch(error => {
    console.error(error.message)
    process.exitCode = 1
  })
}

module.exports = { app, startServer }
