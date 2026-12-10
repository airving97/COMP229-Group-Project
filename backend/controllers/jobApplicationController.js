const JobApplication = require('../models/JobApplication')

function serializeApplication(application) {
  return {
    id: application._id.toString(),
    title: application.jobTitle,
    company: application.companyName,
    date: application.applicationDate.toISOString().slice(0, 10),
    status: application.status,
  }
}

function toModelFields(body = {}) {
  const fields = {}
  if (body.title !== undefined) fields.jobTitle = body.title
  if (body.company !== undefined) fields.companyName = body.company
  if (body.date !== undefined) fields.applicationDate = body.date
  if (body.status !== undefined) fields.status = body.status
  return fields
}

async function getApplications(req, res, next) {
  try {
    const applications = await JobApplication.find({ userId: req.user._id }).sort({ createdAt: 1 })
    return res.json(applications.map(serializeApplication))
  } catch (error) {
    return next(error)
  }
}

async function createApplication(req, res, next) {
  try {
    const application = await JobApplication.create({
      ...toModelFields(req.body),
      userId: req.user._id,
    })
    return res.status(201).json(serializeApplication(application))
  } catch (error) {
    return next(error)
  }
}

async function updateApplication(req, res, next) {
  try {
    const application = await JobApplication.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      toModelFields(req.body),
      { new: true, runValidators: true }
    )
    if (!application) {
      return res.status(404).json({ message: 'Job application not found.' })
    }
    return res.json(serializeApplication(application))
  } catch (error) {
    return next(error)
  }
}

async function deleteApplication(req, res, next) {
  try {
    const application = await JobApplication.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    })
    if (!application) {
      return res.status(404).json({ message: 'Job application not found.' })
    }
    return res.status(204).end()
  } catch (error) {
    return next(error)
  }
}

module.exports = { getApplications, createApplication, updateApplication, deleteApplication }
