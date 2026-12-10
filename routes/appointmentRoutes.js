const express = require("express");
const router = express.Router();

const {
   createAppointment,
   getAppointments,
   updateAppointment,
   deleteAppointment
} = require("../controllers/appointmentController");

const {protect} = require("../middleware/authMiddleware");

router.post("/", protect, createAppointment);
router.get("/", protect, getAppointments);
router.put("/:id", protect, updateAppointment);
router.patch("/:id/cancel", protect, deleteAppointment);

module.exports = router;
