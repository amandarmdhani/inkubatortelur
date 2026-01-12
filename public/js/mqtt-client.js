// client-side socket.io relay for MQTT messages
const socket = io(); // connects to server that served this page

const connectionStatus = document.getElementById('connection-status');
socket.on('connect', () => {
  connectionStatus.textContent = 'Connected';
  connectionStatus.style.color = 'green';
});
socket.on('disconnect', () => {
  connectionStatus.textContent = 'Disconnected';
  connectionStatus.style.color = 'red';
});

// handle incoming mqtt messages relayed by server
socket.on('mqtt', ({ topic, message, timestamp }) => {
  try {
    // sample topics: studio/oven/temp, studio/oven/hum
    if (topic.includes('temp')) {
      document.getElementById('temp-value').textContent = message;
    } else if (topic.includes('hum')) {
      document.getElementById('hum-value').textContent = message;
    }

    // add to log
    const log = document.getElementById('log');
    if (log) {
      const el = document.createElement('div');
      const t = new Date(timestamp).toLocaleTimeString();
      el.textContent = `[${t}] ${topic} → ${message}`;
      log.prepend(el);
    }
  } catch (e) {
    console.error('mqtt message handler error', e);
  }
});
