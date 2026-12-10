const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function createToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' })
}

function publicUser(user) {
  return { id: user._id.toString(), name: user.name, email: user.email }
}

async function register(req, res, next) {
  const body = req.body || {}
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const password = body.password

  if (!name || !EMAIL_PATTERN.test(email) || typeof password !== 'string' || password.length < 8) {
    return res.status(400).json({
      message: 'Name, a valid email, and a password of at least 8 characters are required.',
    })
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10)
    const user = await User.create({ name, email, password: passwordHash })
    return res.status(201).json({
      token: createToken(user._id.toString()),
      user: publicUser(user),
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'An account with this email already exists.' })
    }
    return next(error)
  }
}

async function login(req, res, next) {
  const body = req.body || {}
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const password = body.password
  if (!EMAIL_PATTERN.test(email) || typeof password !== 'string') {
    return res.status(400).json({ message: 'Email and password are required.' })
  }

  try {
    const user = await User.findOne({ email }).select('+password')
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password.' })
    }

    return res.json({ token: createToken(user._id.toString()), user: publicUser(user) })
  } catch (error) {
    return next(error)
  }
}

function getProfile(req, res) {
  return res.json({ user: publicUser(req.user) })
}

module.exports = { register, login, getProfile }
