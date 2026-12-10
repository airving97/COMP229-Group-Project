const Appointment = require('../models/Appointment')

function serializeAppointment(appointment) {
  return {
    id: appointment._id.toString(),
    type: appointment.appointmentType,
    date: appointment.appointmentDate.toISOString().slice(0, 10),
    time: appointment.appointmentTime,
    location: appointment.location,
  }
}

function toModelFields(body = {}) {
  const fields = {}
  if (body.type !== undefined) fields.appointmentType = body.type
  if (body.date !== undefined) fields.appointmentDate = body.date
  if (body.time !== undefined) fields.appointmentTime = body.time
  if (body.location !== undefined) fields.location = body.location
  return fields
}

async function getAppointments(req, res, next) {
  try {
    const appointments = await Appointment.find({ userId: req.user._id }).sort({ appointmentDate: 1 })
    return res.json(appointments.map(serializeAppointment))
  } catch (error) {
    return next(error)
  }
}

async function createAppointment(req, res, next) {
  try {
    const appointment = await Appointment.create({
      ...toModelFields(req.body),
      userId: req.user._id,
    })
    return res.status(201).json(serializeAppointment(appointment))
  } catch (error) {
    return next(error)
  }
}

async function updateAppointment(req, res, next) {
  try {
    const appointment = await Appointment.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      toModelFields(req.body),
      { new: true, runValidators: true }
    )
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found.' })
    }
    return res.json(serializeAppointment(appointment))
  } catch (error) {
    return next(error)
  }
}

async function deleteAppointment(req, res, next) {
  try {
    const appointment = await Appointment.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    })
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found.' })
    }
    return res.status(204).end()
  } catch (error) {
    return next(error)
  }
}

module.exports = { getAppointments, createAppointment, updateAppointment, deleteAppointment }
