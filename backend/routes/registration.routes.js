const router = require("express").Router();
const registrationController = require("../controllers/registration.controller");

router.post("/", registrationController.createRegistration);
router.get("/", registrationController.getRegistrations);

module.exports = router;
