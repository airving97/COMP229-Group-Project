const jwt = require('jsonwebtoken')
const User = require('../models/User')

async function protect(req, res, next) {
  const authorization = req.get('authorization')
  if (!authorization || !authorization.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authentication token required.' })
  }

  try {
    const { id } = jwt.verify(authorization.slice(7), process.env.JWT_SECRET)
    const user = await User.findById(id)
    if (!user) {
      return res.status(401).json({ message: 'User no longer exists.' })
    }

    req.user = user
    return next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Invalid or expired token.' })
    }

    return next(error)
  }
}

module.exports = { protect }
