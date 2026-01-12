const express = require("express");
const router = express.Router();
const mqttClient = require("../config/mqtt");

// Publish ON/OFF device
router.post("/device", (req, res) => {
    const { status } = req.body;

    if (status === undefined)
        return res.status(400).json({ error: "Missing status" });

    mqttClient.publish("device/control", String(status));

    return res.json({ success: true, message: "Device control sent" });
});

// Publish SERVO
router.post("/servo", (req, res) => {
    const { angle } = req.body;

    if (angle === undefined)
        return res.status(400).json({ error: "Missing angle" });

    mqttClient.publish("device/servo", String(angle));

    return res.json({ success: true, message: "Servo command sent" });
});

// Publish CUSTOM TOPIC
router.post("/publish", (req, res) => {
    const { topic, message } = req.body;

    if (!topic || message === undefined)
        return res.status(400).json({ error: "Missing topic/message" });

    mqttClient.publish(topic, String(message));

    return res.json({ success: true, message: "Published OK" });
});

module.exports = router;
