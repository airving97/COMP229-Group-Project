
const Appointment = require("../models/Appointment");

// CREATE appointment
exports.createAppointment = async (req, res) => {
    try {
        const appointment = new Appointment({
            ...req.body,
            userId: req.user.id
        });

        const savedAppointment = await appointment.save();

        res.status(201).json(savedAppointment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// GET appointments for logged-in user
exports.getAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({
            userId: req.user.id
        }).populate("jobApplicationId");

        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE appointment
exports.updateAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.id
            },
            req.body,
            { new: true, runValidators: true }
        );

        if (!appointment) {
            return res.status(404).json({
                message: "Appointment not found"
            });
        }

        res.json(appointment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE appointment
exports.deleteAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!appointment) {
            return res.status(404).json({
                message: "Appointment not found"
            });
        }

        res.json({ message: "Appointment deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
