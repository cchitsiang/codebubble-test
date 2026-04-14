// Intentionally buggy file for testing fix/debug prompts

function divide(a, b) {
  // BUG: no zero check
  return a / b;
}

function fetchData(url) {
  // BUG: no error handling, no await
  fetch(url).then(r => r.json());
}

function processItems(items) {
  // BUG: mutates input array
  items.sort();
  for (let i = 0; i <= items.length; i++) {  // BUG: off-by-one
    console.log(items[i].toUpperCase());
  }
}

module.exports = { divide, fetchData, processItems };
