const path = require("path");
const { sensorData } = require("./mqttController"); // jika ada mqtt

exports.monitoring = (req, res) => {
    res.sendFile(path.join(__dirname, "../public/pages/monitoring.html"));
};

// API sensor
exports.getSensor = (req, res) => {
    res.json(sensorData); 
};
