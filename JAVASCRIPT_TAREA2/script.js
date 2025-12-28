const pads = document.querySelectorAll(".drum-pad");
const display = document.getElementById("display");
let power = true;
let volume = 0.5; 



pads.forEach(pad => {
  pad.addEventListener("click", () => {
    playSound(pad.innerText, pad.id);
  });
});


document.addEventListener("keydown", (e) => {
  const key = e.key.toUpperCase();
  const audio = document.getElementById(key);
  if (audio) {
    const pad = audio.parentElement;
    playSound(key, pad.id);
  }
});

function playSound(key, name) {
  if (!power) return; 

  const audio = document.getElementById(key);
  audio.volume = volume;
  audio.currentTime = 0;
  audio.play();

  display.innerText = name;
}

const powerBtn = document.getElementById("power-btn");

powerBtn.addEventListener("click", () => {
  power = !power;

  powerBtn.innerText = power ? "ON" : "OFF";
  display.innerText = power ? "Power ON" : "Power OFF";
});

const volUp = document.getElementById("vol-up");
const volDown = document.getElementById("vol-down");
const volValue = document.getElementById("vol-value");

volUp.addEventListener("click", () => {
  if (volume < 1) {
    volume += 0.1;
    volume = Math.min(volume, 1);
    updateVolume();
  }
});

volDown.addEventListener("click", () => {
  if (volume > 0) {
    volume -= 0.1;
    volume = Math.max(volume, 0);
    updateVolume();
  }
});

function updateVolume() {
  volValue.innerText = Math.round(volume * 100) + "%";
  display.innerText = "Volume: " + Math.round(volume * 100) + "%";
}


