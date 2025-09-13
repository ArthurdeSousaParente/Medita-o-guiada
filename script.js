const circle = document.getElementById('circle');
const instruction = document.getElementById('instruction');
const toggleBtn = document.getElementById('toggle');
const timerDisplay = document.getElementById('timer');
const cyclesDisplay = document.getElementById('cycles');
const durationSelect = document.getElementById('duration');
const bgSound = document.getElementById('bg-sound');

let isRunning = false;
let interval, countdown;
let currentPhase = 0;
let cycles = 0;

// fases de respiração
const phases = [
  { text: "Inspire", scale: 1.5, time: 4000, color: "#a1c4fd" },
  { text: "Segure", scale: 1.5, time: 3000, color: "#c2e9fb" },
  { text: "Expire", scale: 1, time: 4000, color: "#89f7fe" },
  { text: "Segure", scale: 1, time: 3000, color: "#c2e9fb" }
];

let sessionDuration = parseInt(durationSelect.value); // segundos
let timeLeft = sessionDuration;

// Atualiza o timer na tela
function updateTimerDisplay() {
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");
  timerDisplay.textContent = `${minutes}:${seconds}`;
}

// Atualiza os ciclos completos
function updateCycles() {
  cyclesDisplay.textContent = `Ciclos: ${cycles}`;
}

// Inicia meditação
function startMeditation() {
  isRunning = true;
  toggleBtn.textContent = "Pausar";
  currentPhase = 0;
  cycles = 0;
  timeLeft = sessionDuration;
  updateTimerDisplay();
  updateCycles();
  bgSound.play();
  runPhase();
  startCountdown();
}

// Pausa / para meditação
function stopMeditation() {
  isRunning = false;
  toggleBtn.textContent = "Iniciar";
  instruction.textContent = "Clique em iniciar";
  circle.style.transform = "scale(1)";
  circle.style.background = "linear-gradient(135deg, #89f7fe, #66a6ff)";
  clearTimeout(interval);
  clearInterval(countdown);
  bgSound.pause();
  bgSound.currentTime = 0;
}

// Executa a fase de respiração
function runPhase() {
  if (!isRunning) return;

  const phase = phases[currentPhase];
  instruction.textContent = phase.text;
  circle.style.transform = `scale(${phase.scale})`;
  circle.style.background = `linear-gradient(135deg, ${phase.color}, #66a6ff)`;

  interval = setTimeout(() => {
    if (currentPhase === phases.length - 1) cycles++; // conta ciclos completos
    updateCycles();

    currentPhase = (currentPhase + 1) % phases.length;
    runPhase();
  }, phase.time);
}

// Contagem regressiva da sessão
function startCountdown() {
  countdown = setInterval(() => {
    if (!isRunning) return;

    timeLeft--;
    updateTimerDisplay();

    if (timeLeft <= 0) {
      stopMeditation();
      instruction.textContent = "Sessão concluída 🙏";
    }
  }, 1000);
}

// Eventos
toggleBtn.addEventListener('click', () => {
  if (isRunning) {
    stopMeditation();
  } else {
    startMeditation();
  }
});

// Atualiza duração da sessão
durationSelect.addEventListener('change', () => {
  sessionDuration = parseInt(durationSelect.value);
  timeLeft = sessionDuration;
  updateTimerDisplay();
});
