const router = require("express").Router();
const dashboard = require("../controller/dashboardController");

router.get("/", dashboard.dashboard);
router.get("/dashboard", dashboard.dashboard);
router.get("/monitoring", dashboard.monitoring);
router.get("/report", dashboard.report);
router.get("/controlling", dashboard.controlling);

module.exports = router;
