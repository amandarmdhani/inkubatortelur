const socket = io();

const modeStatus = document.getElementById('mode-status');
const modeBtn = document.getElementById('mode-btn');

const fanStatus = document.getElementById('fan-status');
const fanBtn = document.getElementById('fan-btn');

const lampStatus = document.getElementById('lamp-status');
const lampBtn = document.getElementById('lamp-btn');

// default disabled sampai mode MANUAL
fanBtn.disabled = true;
lampBtn.disabled = true;

socket.on('mqtt', ({ topic, message }) => {

  if (topic === 'tubesIoT/control/mode') {
    modeStatus.textContent = message;
    modeBtn.textContent = message === 'AUTO' ? 'Switch to MANUAL' : 'Switch to AUTO';

    const manual = message === 'MANUAL';
    fanBtn.disabled = !manual;
    lampBtn.disabled = !manual;
  }

  if (topic === 'tubesIoT/kipas') {
    fanStatus.textContent = message;
    fanBtn.textContent = message === 'ON' ? 'Matikan' : 'Nyalakan';
  }

  if (topic === 'tubesIoT/lampu') {
    lampStatus.textContent = message;
    lampBtn.textContent = message === 'ON' ? 'Matikan' : 'Nyalakan';
  }
});

// ================= BUTTON ACTION =================

modeBtn.onclick = () => {
  const next = modeStatus.textContent === 'AUTO' ? 'MANUAL' : 'AUTO';
  socket.emit('publish', {
    topic: 'tubesIoT/control/mode',
    message: next
  });
};

fanBtn.onclick = () => {
  const next = fanStatus.textContent === 'ON' ? 'OFF' : 'ON';
  socket.emit('publish', {
    topic: 'tubesIoT/kipas',
    message: next
  });
};

lampBtn.onclick = () => {
  const next = lampStatus.textContent === 'ON' ? 'OFF' : 'ON';
  socket.emit('publish', {
    topic: 'tubesIoT/lampu',
    message: next
  });
};
