// ================= SOCKET.IO =================
const socket = io();

// ================= ELEMENT =================
const tempValueEl = document.getElementById('temp-value');
const humValueEl = document.getElementById('hum-value');
const gasValueEl = document.getElementById('gas-value');
const eggCountEl = document.getElementById('egg-count');

const fanStatusEl = document.getElementById('fan-status');
const lampStatusEl = document.getElementById('lamp-status');
const flameStatusEl = document.getElementById('flame-status');
const conditionStatusEl = document.getElementById('condition-status');

// ENDOG BUTTON
const eggPlusBtn = document.getElementById('egg-plus');
const eggMinusBtn = document.getElementById('egg-minus');

// ================= CHART DATA =================
let labels = [];
let dataTemp = [];

// ================= CHART =================
const ctx = document.getElementById('tempChart').getContext('2d');
const tempChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels,
    datasets: [{
      label: 'Temperature (°C)',
      data: dataTemp,
      tension: 0.3,
      borderWidth: 2,
      fill: true,
      backgroundColor: 'rgba(36,66,45,0.12)',
      borderColor: '#24422D',
      pointRadius: 2
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { suggestedMin: 20, suggestedMax: 45 }
    },
    plugins: { legend: { display: false } }
  }
});

// ================= HELPER SUHU =================
function handleTemperature(suhu) {
  tempValueEl.textContent = suhu.toFixed(1) + ' °C';

  const time = new Date().toLocaleTimeString();
  labels.push(time);
  dataTemp.push(suhu);

  if (labels.length > 25) {
    labels.shift();
    dataTemp.shift();
  }
  tempChart.update();

  if (suhu > 39) {
    conditionStatusEl.textContent = 'TIDAK AMAN';
    conditionStatusEl.style.color = 'red';
    fanStatusEl.textContent = 'ON';
    lampStatusEl.textContent = 'OFF';
  } else {
    conditionStatusEl.textContent = 'AMAN';
    conditionStatusEl.style.color = 'green';
    fanStatusEl.textContent = 'OFF';
    lampStatusEl.textContent = 'ON';
  }
}

// ================= ENDOG MANUAL =================
let eggCount = parseInt(localStorage.getItem('eggCount')) || 0;
eggCountEl.textContent = eggCount;

eggPlusBtn.addEventListener('click', () => {
  eggCount++;
  eggCountEl.textContent = eggCount;
  localStorage.setItem('eggCount', eggCount);
});

eggMinusBtn.addEventListener('click', () => {
  if (eggCount > 0) {
    eggCount--;
    eggCountEl.textContent = eggCount;
    localStorage.setItem('eggCount', eggCount);
  }
});

// ================= MQTT DATA =================
socket.on('mqtt', (payload) => {
  const topic = payload.topic || '';
  const message = payload.message;

  if (topic.includes('temperature') || topic.includes('suhu')) {
    handleTemperature(parseFloat(message));
  }
  else if (topic.includes('humidity')) {
    humValueEl.textContent = message + ' %';
  }
  else if (topic.includes('gas')) {
    gasValueEl.textContent = message;
  }
  else if (topic.includes('flame')) {
    flameStatusEl.textContent = message;
  }
});

// ================= DIRECT SUHU EVENT =================
socket.on('suhu', (data) => {
  handleTemperature(parseFloat(data));
});

// ================= SOCKET STATUS =================
socket.on('connect', () => console.log('✅ Dashboard connected'));
socket.on('disconnect', () => console.log('❌ Dashboard disconnected'));
