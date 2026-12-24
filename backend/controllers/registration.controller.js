const mongoose = require("mongoose");
const Registration = require("../models/Registration");
const Event = require("../models/Event");

exports.createRegistration = async (req, res) => {
  try {
    const body = req.body || {};
    const studentName =
      typeof body.studentName === "string" ? body.studentName.trim() : "";
    const rollNumber =
      typeof body.rollNumber === "string"
        ? body.rollNumber.trim().toUpperCase()
        : "";
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const department =
      typeof body.department === "string" ? body.department.trim() : "";
    const eventId =
      typeof body.eventId === "string" ? body.eventId.trim() : "";

    if (!studentName || !rollNumber || !email || !department || !eventId) {
      return res.status(400).json({ message: "All fields are mandatory" });
    }
    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({ message: "Invalid event ID" });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Selected event does not exist" });
    }

    const duplicate = await Registration.findOne({ rollNumber, eventId });
    if (duplicate) {
      return res
        .status(409)
        .json({ message: "Student is already registered for this event" });
    }

    const count = await Registration.countDocuments({ eventId });
    if (count >= event.maxParticipants) {
      return res
        .status(409)
        .json({ message: "Event has reached maximum participants" });
    }

    const registration = await Registration.create({
      studentName,
      rollNumber,
      email,
      department,
      eventId,
    });
    res.status(201).json(registration);
  } catch (e) {
    if (e.code === 11000) {
      return res
        .status(409)
        .json({ message: "Student is already registered for this event" });
    }
    if (e.name === "ValidationError") {
      return res.status(400).json({ message: e.message });
    }
    res.status(500).json({ message: "Failed to register student" });
  }
};

exports.getRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate("eventId", "title category venue eventDate")
      .sort({ createdAt: -1 });
    res.json(registrations);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
