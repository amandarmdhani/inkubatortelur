require('dotenv').config();
const express = require('express');
const http = require('http');
const path = require('path');
const cors = require('cors');
const mqtt = require('mqtt');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ================= MQTT =================
const mqttClient = mqtt.connect('mqtt://broker.hivemq.com');

// 🔥 STORAGE SUHU (HISTORI)
let temperatureHistory = [];

mqttClient.on('connect', () => {
  console.log('✅ MQTT Connected');
  mqttClient.subscribe('tubesIoT/#');
});

mqttClient.on('message', (topic, message) => {
  const value = message.toString();
  console.log(`📡 MQTT ${topic}: ${value}`);

  // SIMPAN HISTORI SUHU
  if (topic === 'tubesIoT/suhu') {
    const suhu = parseFloat(value);
    const time = new Date().toLocaleTimeString();

    temperatureHistory.push({ time, suhu });

    // SIMPAN MAX 60 DATA (≈1 jam)
    if (temperatureHistory.length > 60) {
      temperatureHistory.shift();
    }
  }

  // REALTIME KE DASHBOARD & MONITORING
  io.emit('mqtt', { topic, message: value });
});

// ================= SOCKET =================
io.on('connection', (socket) => {

  socket.on('publish', ({ topic, message }) => {
    mqttClient.publish(topic, message);
  });

});

// ================= ROUTES =================
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/pages/dashboard.html'));
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/pages/dashboard.html'));
});

app.get('/monitoring', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/pages/monitoring.html'));
});

app.get('/report', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/pages/report.html'));
});

app.get('/controlling', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/pages/controlling.html'));
});

// 🔥 API KHUSUS REPORT (HISTORI)
app.get('/api/report/suhu', (req, res) => {
  res.json(temperatureHistory);
});

// ================= SERVER =================
const PORT = 4000;
server.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
