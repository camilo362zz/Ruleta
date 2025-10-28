const canvas = document.getElementById("ruleta");
const ctx = canvas.getContext("2d");
const girarBtn = document.getElementById("girar");
const resultado = document.getElementById("resultado");
const numSegmentos = 100;
const anguloPorSegmento = (2 * Math.PI) / numSegmentos;
let anguloActual = 0;

function dibujarRuleta() {
  for (let i = 0; i < numSegmentos; i++) {
    const anguloInicio = i * anguloPorSegmento;
    const anguloFin = anguloInicio + anguloPorSegmento;
    ctx.beginPath();
    ctx.moveTo(250, 250);
    ctx.arc(250, 250, 250, anguloInicio, anguloFin);
    ctx.fillStyle = i % 2 === 0 ? "#ffcc00" : "#ff6600";
    ctx.fill();
    ctx.save();
    ctx.translate(250, 250);
    ctx.rotate(anguloInicio + anguloPorSegmento / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#000";
    ctx.font = "bold 14px Arial";
    ctx.fillText(i + 1, 230, 5);
    ctx.restore();
  }
}

function lanzarConfeti() {
  const duration = 3 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  const interval = setInterval(function() {
    const timeLeft = animationEnd - Date.now();
    if (timeLeft <= 0) return clearInterval(interval);
    const particleCount = 50 * (timeLeft / duration);
    confetti(Object.assign({}, defaults, {
      particleCount,
      origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 }
    }));
  }, 250);
}

function girarRuleta() {
  const giro = Math.random() * 360 + 3600;
  const duracion = 5000;
  const inicio = Date.now();

  function animar() {
    const tiempo = Date.now() - inicio;
    if (tiempo >= duracion) {
      const anguloFinal = (anguloActual + giro) % 360;
      const numeroGanador = Math.floor(numSegmentos - (anguloFinal / 360) * numSegmentos) % numSegmentos;
      resultado.textContent = `Número ganador: ${numeroGanador + 1}`;
      lanzarConfeti();
      return;
    }
    const progreso = tiempo / duracion;
    const angulo = anguloActual + giro * Math.sin((progreso * Math.PI) / 2);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(250, 250);
    ctx.rotate((angulo * Math.PI) / 180);
    ctx.translate(-250, -250);
    dibujarRuleta();
    ctx.restore();
    requestAnimationFrame(animar);
  }
  requestAnimationFrame(animar);
}

dibujaRuleta = dibujarRuleta;
dibujaRuleta();
girarBtn.addEventListener("click", girarRuleta);
