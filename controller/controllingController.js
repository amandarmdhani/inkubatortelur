const path = require("path");
const { sendControl } = require("./mqttController");

exports.controlling = (req, res) => {
    res.sendFile(path.join(__dirname, "../public/pages/controlling.html"));
};

// POMPA
exports.pompaOn = (req, res) => {
    sendControl("inkubator/controlling/pompa", "ON");
    res.json({ status: "Pompa ON" });
};

exports.pompaOff = (req, res) => {
    sendControl("inkubator/controlling/pompa", "OFF");
    res.json({ status: "Pompa OFF" });
};

// KIPAS
exports.kipasOn = (req, res) => {
    sendControl("inkubator/controlling/kipas", "ON");
    res.json({ status: "Kipas ON" });
};

exports.kipasOff = (req, res) => {
    sendControl("inkubator/controlling/kipas", "OFF");
    res.json({ status: "Kipas OFF" });
};

// LAMPU
exports.lampuOn = (req, res) => {
    sendControl("inkubator/controlling/lampu", "ON");
    res.json({ status: "Lampu ON" });
};

exports.lampuOff = (req, res) => {
    sendControl("inkubator/controlling/lampu", "OFF");
    res.json({ status: "Lampu OFF" });
};
