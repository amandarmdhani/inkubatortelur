const avgTempEl = document.getElementById('avgTemp');
const ctx = document.getElementById('reportChart').getContext('2d');

const reportChart = new Chart(ctx, {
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

// 🔥 AMBIL DATA HISTORI SUHU
fetch('/api/report/suhu')
  .then(res => res.json())
  .then(data => {
    if (!data.length) return;

    let total = 0;

    data.forEach(d => {
      reportChart.data.labels.push(d.time);
      reportChart.data.datasets[0].data.push(d.suhu);
      total += d.suhu;
    });

    const avg = total / data.length;
    avgTempEl.innerText = avg.toFixed(1) + ' °C';

    reportChart.update();
  });
