const path = require("path");

exports.report = (req, res) => {
    res.sendFile(path.join(__dirname, "../public/pages/report.html"));
};
