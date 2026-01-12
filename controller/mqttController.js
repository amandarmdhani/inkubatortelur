const mqtt = require("mqtt");

const options = {
    host: "broker.emqx.io",
    port: 1883,
    username: "inkubator_telur",
    password: ""
};

const client = mqtt.connect(options);

client.on("connect", () => {
    console.log("MQTT Connected");
});

// fungsi publish
exports.sendControl = (topic, message) => {
    client.publish(topic, message);
};

// jika butuh data sensor
exports.sensorData = {
    suhu: 0,
    kelembaban: 0
};
