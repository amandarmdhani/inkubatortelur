const express = require('express');
const path = require('path');
const router = express.Router();

// ROOT → DASHBOARD
router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/dashboard.html'));
});

// DASHBOARD
router.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/dashboard.html'));
});

// MONITORING
router.get('/monitoring', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/monitoring.html'));
});

// REPORT
router.get('/report', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/report.html'));
});

// CONTROLLING
router.get('/controlling', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/controlling.html'));
});

module.exports = router;
