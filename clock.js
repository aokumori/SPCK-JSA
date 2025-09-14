document.addEventListener('DOMContentLoaded', function() {
  const hourHand = document.querySelector('.hour-hand');
  const minuteHand = document.querySelector('.minute-hand');
  const secondHand = document.querySelector('.second-hand');
  const digitalDisplay = document.querySelector('.digital');

  function setClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const ms = now.getMilliseconds();

    const secondRotation = 6 * (seconds + ms / 1000);
    const minuteRotation = 6 * minutes + secondRotation / 60;
    const hourRotation = 30 * (hours % 12) + minuteRotation / 12;

    secondHand.style.transform = `rotate(${secondRotation}deg)`;
    minuteHand.style.transform = `rotate(${minuteRotation}deg)`;
    hourHand.style.transform = `rotate(${hourRotation}deg)`;

    digitalDisplay.textContent =
      `${hours.toString().padStart(2, '0')}:` +
      `${minutes.toString().padStart(2, '0')}:` +
      `${seconds.toString().padStart(2, '0')}`;
  }

  setClock();
  setInterval(setClock, 50);
});


let modenum = 1; // use let so it can change
const modeLabel = document.getElementById("mode-label");

function updateLabel() {
  if (modenum > 3) modenum = 1;
  if (modenum < 1) modenum = 3;

  if (modenum === 1) {
    modeLabel.textContent = "Clock";
    document.querySelector(".clock-container").classList.remove("hide");
    document.querySelector(".alarm-section").classList.add("hide");
    document.querySelector(".sw-wrapper").classList.add("hide");
  } else if (modenum === 2) {
    modeLabel.textContent = "Alarm";
    document.querySelector(".alarm-section").classList.remove("hide");
    document.querySelector(".clock-container").classList.add("hide");
    document.querySelector(".sw-wrapper").classList.add("hide");
  } else if (modenum === 3) {
    modeLabel.textContent = "Stopwatch";
    document.querySelector(".sw-wrapper").classList.remove("hide");
    document.querySelector(".clock-container").classList.add("hide");
    document.querySelector(".alarm-section").classList.add("hide");
  }
}

document.getElementById("mode-up").onclick = () => {
  modenum++;
  updateLabel();
};

document.getElementById("mode-down").onclick = () => {
  modenum--;
  updateLabel();
};

// initialize on load
updateLabel();
3
