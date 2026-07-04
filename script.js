let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

// Elements
const time = document.getElementById("time");
const startbtn = document.getElementById("startbtn");
const stopbtn = document.getElementById("stopbtn");
const resetbtn = document.getElementById("resetbtn");

function updateTime() {
  milliseconds++;

  if (milliseconds === 100) {
    milliseconds = 0;
    seconds++;
  }

  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }

  if (minutes === 60) {
    minutes = 0;
    hours++;
  }

  time.innerText = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}:${String(milliseconds).padStart(2, "0")}`;
}

startbtn.addEventListener("click", function () {
  startbtn.classList.add("start-active");

  setTimeout(function () {
    startbtn.classList.remove("start-active");
  }, 300);

  if (timer !== null) return;

  timer = setInterval(updateTime, 10);
});

stopbtn.addEventListener("click", function () {
  stopbtn.classList.add("stop-active");

  setTimeout(function () {
    stopbtn.classList.remove("stop-active");
  }, 300);

  clearInterval(timer);
  timer = null;
});

resetbtn.addEventListener("click", function () {
  resetbtn.classList.add("reset-active");

  setTimeout(function () {
    resetbtn.classList.remove("reset-active");
  }, 300);

  clearInterval(timer);
  timer = null;

  milliseconds = 0;
  seconds = 0;
  minutes = 0;
  hours = 0;

  time.innerText = "00:00:00:00";
});
