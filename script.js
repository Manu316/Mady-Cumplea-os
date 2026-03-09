console.log("⚠ SISTEMA CONFIDENCIAL ⚠");
console.log("Si estás leyendo esto...");
console.log("significa que intentas hackear el expediente de Madyson.");
console.log("Nivel de sospecha aumentado.");

const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const loginMessage = document.getElementById("loginMessage");
const loginScreen = document.getElementById("loginScreen");
const loadingScreen = document.getElementById("loadingScreen");
const mainSite = document.getElementById("mainSite");

const loadingBar = document.getElementById("loadingBar");
const loadingText = document.getElementById("loadingText");

const scanBtn = document.getElementById("scanBtn");
const appealBtn = document.getElementById("appealBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const downloadBtn = document.getElementById("downloadBtn");
const downloadModal = document.getElementById("downloadModal");
const closeDownloadBtn = document.getElementById("closeDownloadBtn");

const progressBar = document.getElementById("progressBar");
const logText = document.getElementById("logText");
const resultado = document.getElementById("resultado");
const modal = document.getElementById("modal");
const terminalLogs = document.getElementById("terminalLogs");

const PASSWORD = "MadyTherian123";
const TARGET_NAME = "Madyson";

let scanRunning = false;

document.getElementById("nombreObjetivo").textContent = TARGET_NAME;

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const enteredPassword = passwordInput.value.trim();

  if (enteredPassword === PASSWORD) {
    loginMessage.style.color = "#166534";
    loginMessage.textContent = "Acceso concedido. Activando protocolo...";

    loginScreen.classList.add("hidden-screen");

    setTimeout(() => {
      loadingScreen.classList.remove("hidden-screen");
      runLoadingSequence();
    }, 500);
  } else {
    loginMessage.style.color = "#b91c1c";
    loginMessage.textContent = "Contraseña incorrecta. Acceso denegado por la autoridad.";
    passwordInput.value = "";
    passwordInput.focus();
  }
});

function runLoadingSequence() {
  const steps = [
    "Inicializando protocolo de seguridad...",
    "Verificando credenciales federales...",
    "Conectando con la base de datos de rarezas...",
    "Consultando Registro Nacional Therian...",
    "Recuperando expediente clasificado...",
    "Validando nivel de sospecha...",
    "Habilitando acceso institucional..."
  ];

  let current = 0;

  const interval = setInterval(() => {
    if (current < steps.length) {
      loadingText.textContent = steps[current];
      const progress = ((current + 1) / steps.length) * 100;
      loadingBar.style.width = `${progress}%`;
      current++;
    } else {
      clearInterval(interval);

      setTimeout(() => {
        loadingScreen.classList.add("hidden-screen");
        mainSite.classList.add("show");
        addTerminalLog(`> Operador autenticado correctamente.`);
        addTerminalLog(`> Expediente THR-047-A abierto.`);
        addTerminalLog(`> Ciudadana objetivo: ${TARGET_NAME}.`);
      }, 500);
    }
  }, 650);
}

const scanSteps = [
  "Consultando archivos nacionales de rarezas...",
  "Verificando comentario histórico comprometedor...",
  "Escaneando nivel de instinto salvaje...",
  "Analizando edits fotográficos en posesión del denunciante...",
  "Buscando excusas para negar los hechos...",
  "Midiendo probabilidad de que se enoje contigo...",
  "Correlacionando datos con el Registro Federal Therian...",
  "Calculando nivel de ardidez anticipada...",
  "Emitendo resolución preliminar..."
];

scanBtn.addEventListener("click", iniciarEscaneo);
appealBtn.addEventListener("click", mostrarApelacion);
closeModalBtn.addEventListener("click", cerrarApelacion);
downloadBtn.addEventListener("click", mostrarDownloadModal);
closeDownloadBtn.addEventListener("click", cerrarDownloadModal);

function iniciarEscaneo() {
  if (scanRunning) return;

  scanRunning = true;
  resultado.style.display = "none";
  progressBar.style.width = "0%";
  logText.textContent = "Inicializando protocolo de investigación...";

  addTerminalLog("> Solicitud de escaneo recibida.");
  addTerminalLog(`> Iniciando análisis profundo sobre ${TARGET_NAME}...`);

  let currentStep = 0;
  const totalSteps = scanSteps.length;

  const interval = setInterval(() => {
    if (currentStep < totalSteps) {
      const message = scanSteps[currentStep];
      logText.textContent = message;

      const progress = ((currentStep + 1) / totalSteps) * 100;
      progressBar.style.width = `${progress}%`;

      addTerminalLog(`> ${message}`);
      currentStep++;
    } else {
      clearInterval(interval);
      logText.textContent =
        "Proceso finalizado. Dictamen emitido por la autoridad competente.";
      progressBar.style.width = "100%";
      resultado.style.display = "block";
      addTerminalLog("> Resultado final: compatibilidad therian confirmada.");
      addTerminalLog("> Recomendación: seguir molestando de forma periódica.");
      scanRunning = false;
    }
  }, 850);
}

function addTerminalLog(message) {
  const p = document.createElement("p");
  p.textContent = message;
  terminalLogs.appendChild(p);
  terminalLogs.scrollTop = terminalLogs.scrollHeight;
}

function mostrarApelacion() {
  modal.style.display = "flex";
  addTerminalLog("> Se intentó presentar una apelación.");
  addTerminalLog("> Apelación rechazada automáticamente.");
}

function cerrarApelacion() {
  modal.style.display = "none";
}

function mostrarDownloadModal() {
  downloadModal.style.display = "flex";
  addTerminalLog("> Intento de descarga interceptado.");
  addTerminalLog("> La Unidad Especial de Ardidez bloqueó el archivo.");
}

function cerrarDownloadModal() {
  downloadModal.style.display = "none";
}

window.addEventListener("click", function (event) {
  if (event.target === modal) cerrarApelacion();
  if (event.target === downloadModal) cerrarDownloadModal();
});

function inspectEvidence(imageSrc) {

  const viewer = document.getElementById("evidenceViewer");
  const image = document.getElementById("evidenceImage");

  image.src = imageSrc;

  viewer.style.display = "flex";

  addTerminalLog("> Evidencia visual abierta para inspección.");
  addTerminalLog("> Analizando archivo multimedia asociado al caso.");
}

function closeEvidence() {
  document.getElementById("evidenceViewer").style.display = "none";
  addTerminalLog("> Visor de evidencia cerrado.");
}

const togglePassword = document.getElementById("togglePassword");
const eyeOpen = document.getElementById("eyeOpen");
const eyeClosed = document.getElementById("eyeClosed");

togglePassword.addEventListener("click", function () {

  if (passwordInput.type === "password") {

    passwordInput.type = "text";

    eyeOpen.style.display = "none";
    eyeClosed.style.display = "block";

  } else {

    passwordInput.type = "password";

    eyeOpen.style.display = "block";
    eyeClosed.style.display = "none";

  }

});

let typedKeys = "";

document.addEventListener("keydown", function (e) {
  typedKeys += e.key.toLowerCase();

  if (typedKeys.length > 30) {
    typedKeys = typedKeys.slice(-30);
  }

  if (typedKeys.includes("therian")) {
    const alertBox = document.getElementById("therianAlert");

    alertBox.hidden = false;
    document.body.classList.add("therian-mode");

    addTerminalLog("> ALERTA CRÍTICA DEL SISTEMA.");
    addTerminalLog("> Palabra clave 'THERIAN' detectada.");
    addTerminalLog("> El sujeto investigado podría estar presente.");

    setTimeout(() => {
      document.body.classList.remove("therian-mode");
    }, 2000);

    setTimeout(() => {
      alertBox.hidden = true;
    }, 5000);

    typedKeys = "";
  }
});

const loginLogo = document.getElementById("loginLogo");
const secretHint = document.getElementById("secretHint");

let loginLogoClicks = 0;

loginLogo.addEventListener("click", function () {
  loginLogoClicks++;

  if (loginLogoClicks === 5) {
    secretHint.hidden = false;
    loginMessage.style.color = "#7a5a10";
    loginMessage.textContent = "Pista secreta desbloqueada.";
  }
});