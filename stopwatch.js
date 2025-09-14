document.addEventListener('DOMContentLoaded', function() {
  // Elements
  const display = document.getElementById('sw-display');
  const startBtn = document.getElementById('sw-start');
  const stopBtn = document.getElementById('sw-stop');
  const lapBtn = document.getElementById('sw-lap');
  const resetBtn = document.getElementById('sw-reset');
  const lapsList = document.getElementById('sw-laps');

  // Variables
  let startTime = 0;
  let elapsedTime = 0;
  let timerInterval = null;
  let isRunning = false;
  let lapCount = 1;

  // Format time (HH:MM:SS.mmm)
  function formatTime(milliseconds) {
    let hrs = Math.floor(milliseconds / 3600000);
    let mins = Math.floor((milliseconds % 3600000) / 60000);
    let secs = Math.floor((milliseconds % 60000) / 1000);
    let ms = milliseconds % 1000;

    return (
      (hrs < 10 ? "0" + hrs : hrs) + ":" +
      (mins < 10 ? "0" + mins : mins) + ":" +
      (secs < 10 ? "0" + secs : secs) + "." +
      (ms < 10 ? "00" + ms : ms < 100 ? "0" + ms : ms)
    );
  }

  // Start
  function start() {
    if (!isRunning) {
      startTime = Date.now() - elapsedTime;
      timerInterval = setInterval(function() {
        elapsedTime = Date.now() - startTime;
        display.textContent = formatTime(elapsedTime);
      }, 10);

      isRunning = true;
      startBtn.disabled = true;
      stopBtn.disabled = false;
      lapBtn.disabled = false;
    }
  }

  // Stop
  function stop() {
    if (isRunning) {
      clearInterval(timerInterval);
      isRunning = false;
      startBtn.disabled = false;
      stopBtn.disabled = true;
      lapBtn.disabled = true;
    }
  }

  // Reset
  function reset() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    display.textContent = "00:00:00.000";
    isRunning = false;
    startBtn.disabled = false;
    stopBtn.disabled = true;
    lapBtn.disabled = true;

    lapsList.innerHTML = '<div class="sw-no-laps">No laps recorded yet</div>';
    lapCount = 1;
  }

  // Lap
  function lap() {
    if (isRunning) {
      const lapTime = document.createElement('div');
      lapTime.className = 'sw-lap-item';
      lapTime.innerHTML = `
        <div class="sw-lap-number">#${lapCount}</div>
        <div class="sw-lap-time">${formatTime(elapsedTime)}</div>
        <button class="sw-btn-delete">×</button>
      `;

      if (lapsList.querySelector('.sw-no-laps')) {
        lapsList.innerHTML = '';
      }

      lapsList.prepend(lapTime);

      lapTime.querySelector('.sw-btn-delete').addEventListener('click', function() {
        lapTime.remove();
        if (lapsList.children.length === 0) {
          lapsList.innerHTML = '<div class="sw-no-laps">No laps recorded yet</div>';
        }
      });

      lapCount++;
    }
  }

  // Event listeners
  startBtn.addEventListener('click', start);
  stopBtn.addEventListener('click', stop);
  resetBtn.addEventListener('click', reset);
  lapBtn.addEventListener('click', lap);

  // Initialize
  reset();
});
