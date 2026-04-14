// Utility functions for testing grep/search scenarios

function addNumbers(a, b) {
  return a + b;
}

function formatDate(date) {
  return date.toISOString().split('T')[0];
}

function parseConfig(path) {
  const fs = require('fs');
  const data = fs.readFileSync(path, 'utf-8');
  return JSON.parse(data);
}

module.exports = { addNumbers, formatDate, parseConfig };
