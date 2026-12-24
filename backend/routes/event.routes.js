const router = require("express").Router();
const eventController = require("../controllers/event.controller");

router.post("/", eventController.createEvent);
router.get("/", eventController.getEvents);
router.delete("/:id", eventController.deleteEvent);

module.exports = router;
