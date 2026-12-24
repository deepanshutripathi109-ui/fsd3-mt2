const mongoose = require("mongoose");
const Event = require("../models/Event");
const Registration = require("../models/Registration");

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

exports.createEvent = async (req, res) => {
  try {
    const body = req.body || {};
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const description =
      typeof body.description === "string" ? body.description.trim() : "";
    const category =
      typeof body.category === "string" ? body.category.trim() : "";
    const venue = typeof body.venue === "string" ? body.venue.trim() : "";
    const eventDate = body.eventDate ? new Date(body.eventDate) : null;
    const maxParticipants = Number(body.maxParticipants);

    if (!title || !description || !category || !venue || !body.eventDate) {
      return res.status(400).json({ message: "All fields are mandatory" });
    }
    if (!eventDate || Number.isNaN(eventDate.getTime())) {
      return res.status(400).json({ message: "Invalid event date" });
    }
    if (!Number.isInteger(maxParticipants) || maxParticipants < 1) {
      return res
        .status(400)
        .json({ message: "maxParticipants must be a positive whole number" });
    }

    const event = await Event.create({
      title,
      description,
      category,
      venue,
      eventDate,
      maxParticipants,
    });
    res.status(201).json(event);
  } catch (e) {
    if (e.name === "ValidationError") {
      return res.status(400).json({ message: e.message });
    }
    res.status(500).json({ message: "Failed to create event" });
  }
};

exports.getEvents = async (req, res) => {
  try {
    const search =
      typeof req.query.search === "string" ? req.query.search.trim() : "";
    const filter = search
      ? { title: { $regex: escapeRegex(search), $options: "i" } }
      : {};
    const events = await Event.find(filter).sort({ eventDate: 1 });
    res.json(events);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid event ID" });
    }
    const event = await Event.findById(id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    await Registration.deleteMany({ eventId: event._id });
    await event.deleteOne();
    res.json({ message: "Event deleted" });
  } catch (e) {
    res.status(500).json({ message: "Failed to delete event" });
  }
};
