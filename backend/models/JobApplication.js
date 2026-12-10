const mongoose = require('mongoose')

const jobApplicationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    companyName: { type: String, required: true, trim: true },
    jobTitle: { type: String, required: true, trim: true },
    applicationDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ['Applied', 'Under Review', 'Interview', 'Rejected', 'Accepted'],
      default: 'Applied',
    },
  },
  { timestamps: true }
)

jobApplicationSchema.index({ userId: 1 })

module.exports = mongoose.model('JobApplication', jobApplicationSchema)
