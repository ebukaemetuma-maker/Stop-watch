const startBtn = document.querySelector(".start");
const resetBtn = document.querySelector(".reset");
const stopBtn = document.querySelector(".stop");
const timer = document.querySelector(".timer");

let intervalId;
let startTime;
let elapsed = 0; // accumulated elapsed milliseconds when paused
// setInterval function
// calls the passed function
// after a specified delay

startBtn.addEventListener("click", () => handleClick("start"));
resetBtn.addEventListener("click", () => handleClick("reset"));
stopBtn.addEventListener("click", () => handleClick("stop"));

function handleClick(type) {
  if (type === "start") {
    if (intervalId) {
      return;
    }
    // Start or resume: set startTime so Date.now() - startTime === elapsed so far
    startTime = Date.now() - elapsed;

    // Update every second since the display shows hh:mm:ss
    intervalId = setInterval(() => {
      const diff = Date.now() - startTime; // milliseconds elapsed since original start
      elapsed = diff; // keep accumulated elapsed

      const hrs = Math.floor(diff / 3600000); // 1000*60*60
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);

      timer.textContent = `${addPadStart(hrs)}:${addPadStart(
        minutes
      )}:${addPadStart(seconds)}`;
    }, 1000);

    return;
  }
  if (type === "stop") {
    if (!intervalId) return;
    clearInterval(intervalId);
    intervalId = undefined;
    // store elapsed so we can resume later
    if (startTime) {
      elapsed = Date.now() - startTime;
      startTime = undefined;
    }
    return;
  }

  if (type === "reset") {
    if (intervalId) return;
    startTime = undefined;
    timer.textContent = "00:00:00";
  }
}

function addPadStart(value) {
  // ensure an integer is padded (handles floats or undefined)
  const n = Number.isFinite(value) ? Math.floor(Number(value)) : 0;
  return String(n).padStart(2, "0");
}
