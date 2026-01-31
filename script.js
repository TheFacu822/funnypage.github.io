// === CONTADOR REGRESIVO ===
// Evento ficticio: 24 horas desde que se abre la página
const targetTime = Date.now() + 24 * 60 * 60 * 1000;
const countdownEl = document.getElementById("countdown");

function updateCountdown() {
    const now = Date.now();
    const diff = targetTime - now;

    if (diff <= 0) {
        countdownEl.textContent = "SEÑAL ACTIVA";
        return;
    }

    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    countdownEl.textContent =
        `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

setInterval(updateCountdown, 1000);
updateCountdown();

// === VALIDACIÓN DE CÓDIGOS ===
const input = document.getElementById("codeInput");
const button = document.getElementById("submitCode");
const response = document.getElementById("response");

// Códigos falsos del ARG
const secrets = {
    "ORIGEN": "Registro 01 desbloqueado. No mires atrás.",
    "1974": "Archivo dañado. Voces detectadas.",
    "OBSERVAN": "Correcto. Ahora ellos saben que sabés."
};

button.addEventListener("click", () => {
    const value = input.value.toUpperCase().trim();

    if (secrets[value]) {
        response.textContent = secrets[value];
        response.style.color = "#00ff9c";
    } else {
        response.textContent = "Código inválido. Intento registrado.";
        response.style.color = "#ff0033";
    }

    input.value = "";
});