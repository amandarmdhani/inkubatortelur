const router = require("express").Router();
const monitoring = require("../controller/monitoringController");

router.get("/", monitoring.monitoring);

module.exports = router;
