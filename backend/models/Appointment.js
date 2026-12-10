const mongoose = require('mongoose')

const appointmentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    appointmentDate: { type: Date, required: true },
    appointmentTime: { type: String, required: true, trim: true },
    appointmentType: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
  },
  { timestamps: true }
)

appointmentSchema.index({ userId: 1 })

module.exports = mongoose.model('Appointment', appointmentSchema)
