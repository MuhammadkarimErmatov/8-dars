const startBtnEl = document.querySelector(".start-btn");
const redEl = document.querySelector(".red");
const yellowEl = document.querySelector(".yellow");
const greenEl = document.querySelector(".green");
const redTimerEl = document.querySelector(".red-timer");
const greenTimerEl = document.querySelector(".green-timer");
const yellowBtnEl = document.querySelector(".yellow-btn");

const redTime = 15;
const greenTime = 20;
const yellowTime = 3;

let intervalId;
let yellowTimeoutId;

let greenIntervalId;

function redTimer(time) {
  redEl.style.backgroundColor = "red";
  redTimerEl.textContent = time;
  intervalId = setInterval(() => {
    time -= 1;
    redTimerEl.textContent = time;
    if (time === yellowTime) {
      yellowEl.style.backgroundColor = "yellow";
    }
    if (time === 0) {
      clearInterval(intervalId);
      redEl.style.backgroundColor = "rgb(47, 46, 46)";
      redTimerEl.textContent = "";
      yellowEl.style.backgroundColor = "rgb(47, 46, 46)";
      greenTimer(greenTime);
    }
  }, 1000);
}

function yellowTimer() {
  yellowEl.style.backgroundColor = "yellow";
  yellowTimeoutId = setTimeout(() => {
    redTimer(redTime);
    yellowEl.style.backgroundColor = "rgb(47, 46, 46)";
  }, 3000);
}

function greenTimer(time) {
  greenEl.style.backgroundColor = "green";
  greenTimerEl.textContent = time;
  const intervalId = setInterval(() => {
    time -= 1;
    greenTimerEl.textContent = time;
    switch (time) {
      case 3: {
        greenEl.style.backgroundColor = "rgb(47, 46, 46)";
        break;
      }
      case 2: {
        greenEl.style.backgroundColor = "green";
        break;
      }
      case 1: {
        greenEl.style.backgroundColor = "rgb(47, 46, 46)";
        break;
      }
      case 0: {
        greenEl.style.backgroundColor = "green";
        break;
      }
    }
    if (time === 0) {
      clearInterval(intervalId);
      greenEl.style.backgroundColor = "rgb(47, 46, 46)";
      greenTimerEl.textContent = "";
      yellowTimer();
    }
  }, 1000);
}

startBtnEl.onclick = function (event) {
  redTimer(redTime);
};

yellowBtnEl.onclick = function () {

  clearInterval(intervalId);
  clearTimeout(yellowTimeoutId);

  redEl.style.backgroundColor = "rgb(47, 46, 46)";
  greenEl.style.backgroundColor = "rgb(47, 46, 46)";
  yellowEl.style.backgroundColor = "yellow";

  redTimerEl.textContent = "";
  greenTimerEl.textContent = "";
};
