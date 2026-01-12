const router = require("express").Router();
const report = require("../controller/reportController");

router.get("/", report.report);

module.exports = router;
    