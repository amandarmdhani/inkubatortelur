// ================= SOCKET =================
const socket = io();

// ================= DATA STORAGE =================
let suhuData = [];
let timeData = [];

// ================= ELEMENT =================
const avgTempEl = document.getElementById('avgTemp');

// ================= CHART =================
const ctx = document.getElementById('filteredChart').getContext('2d');

const filteredChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: [],
    datasets: [{
      label: 'Temperature (°C)',
      data: [],
      borderWidth: 2,
      tension: 0.4
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: { beginAtZero: false }
    }
  }
});

// ================= MQTT REALTIME =================
socket.on('mqtt', (payload) => {
  if (payload.topic === 'tubesIoT/suhu') {
    const suhu = parseFloat(payload.message);
    const time = new Date().toLocaleTimeString();

    console.log('📡 Monitoring suhu:', suhu);

    suhuData.push(suhu);
    timeData.push(time);

    // SIMPAN MAX 30 DATA
    if (suhuData.length > 30) {
      suhuData.shift();
      timeData.shift();
    }

    // UPDATE CHART
    filteredChart.data.labels = timeData;
    filteredChart.data.datasets[0].data = suhuData;
    filteredChart.update();

    // UPDATE AVERAGE
    const avg =
      suhuData.reduce((a, b) => a + b, 0) / suhuData.length;

    avgTempEl.innerText = avg.toFixed(2) + ' °C';
  }
});

// ==================================================
// ================= REAL CALENDAR ==================
// ==================================================
const calendarTitle = document.getElementById('calendarTitle');
const calendarBody = document.getElementById('calendarBody');
const prevBtn = document.getElementById('prevMonth');
const nextBtn = document.getElementById('nextMonth');

let currentDate = new Date();

function renderCalendar(date) {
  calendarBody.innerHTML = '';

  const year = date.getFullYear();
  const month = date.getMonth();

  const monthNames = [
    'JANUARI','FEBRUARI','MARET','APRIL','MEI','JUNI',
    'JULI','AGUSTUS','SEPTEMBER','OKTOBER','NOVEMBER','DESEMBER'
  ];

  calendarTitle.innerText = `${monthNames[month]} ${year}`;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  let row = document.createElement('tr');

  // kosong sebelum tanggal 1
  for (let i = 0; i < firstDay; i++) {
    row.appendChild(document.createElement('td'));
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const cell = document.createElement('td');
    cell.innerText = day;

    // highlight hari ini
    const today = new Date();
    if (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    ) {
      cell.style.background = '#24422D';
      cell.style.color = 'white';
      cell.style.borderRadius = '6px';
    }

    row.appendChild(cell);

    if ((firstDay + day) % 7 === 0) {
      calendarBody.appendChild(row);
      row = document.createElement('tr');
    }
  }

  calendarBody.appendChild(row);
}

// tombol bulan
prevBtn.onclick = () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar(currentDate);
};

nextBtn.onclick = () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar(currentDate);
};

// render pertama kali
renderCalendar(currentDate);
