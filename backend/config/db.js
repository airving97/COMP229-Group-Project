const mongoose = require('mongoose')

async function connectDB() {
  const uri = process.env.MONGO_URI
  if (!uri) {
    throw new Error('MONGO_URI must be set before starting the API.')
  }

  try {
    await mongoose.connect(uri)
    console.log('Connected to MongoDB.')
  } catch (error) {
    console.error(`MongoDB connection failed (${error.name}). Check MONGO_URI and database network access.`)
    throw new Error(
      'Unable to connect to MongoDB. Check MONGO_URI and database network access.',
      { cause: error }
    )
  }
}

module.exports = connectDB
