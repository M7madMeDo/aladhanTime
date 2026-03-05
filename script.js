const fajr = document.querySelector(".Fajrs");
const dhuhr = document.querySelector(".Dhuhr");
const asr = document.querySelector(".Asr");
const maghrib = document.querySelector(".Maghrib");
const isha = document.querySelector(".Isha");
const colckTime = document.querySelector(".colck");

fetch(
  "https://api.aladhan.com/v1/timingsByCity?city=Cairo&country=Egypt&method=5",
)
  .then((res) => res.json())
  .then((data) => {
    let timing = data.data.timings;
    fajr.innerHTML = timeFormual(timing.Fajr);
    dhuhr.innerHTML = timeFormual(timing.Dhuhr);
    asr.innerHTML = timeFormual(timing.Asr);
    maghrib.innerHTML = timeFormual(timing.Maghrib);
    isha.innerHTML = timeFormual(timing.Isha);
  });

function timeFormual(timeStr) {
  let [hours, minutes] = timeStr.split(":");
  hours = hours % 12 || 12;
  return `${hours}:${minutes} `;
}

setInterval(() => {
  let time = new Date();
  colckTime.innerHTML = time.toLocaleString();
}, 1000);
