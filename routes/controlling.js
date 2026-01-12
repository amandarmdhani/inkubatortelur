const router = require("express").Router();
const controlling = require("../controller/controllingController");

router.get("/", controlling.controlling);

module.exports = router;
