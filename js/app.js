let intervalo = null;
let tiempoRestante = 0;
let colorActual = "red";
let ordenColores = ["red", "green", "yellow"];

function iniciarSemaforo() {
    detenerSemaforo(); // detener si ya estaba corriendo
    colorActual = "red";
    cambiarLuz(colorActual);
    establecerTiempo(colorActual);

    intervalo = setInterval(() => {
        tiempoRestante--;
        document.getElementById("contador").textContent = tiempoRestante;

        if (tiempoRestante <= 0) {
            avanzarColor();
        }
    }, 1000);
}

function detenerSemaforo() {
    clearInterval(intervalo);
}

function reiniciarSemaforo() {
    detenerSemaforo();
    document.getElementById("contador").textContent = 0;
    quitarLuces();

    // 🔹 Resetear posición y velocidad del carro
    carPosition = 0;
    car.style.left = carPosition + "px";
    carSpeed = 0;
}

function avanzarColor() {
    let indice = ordenColores.indexOf(colorActual);
    indice = (indice + 1) % ordenColores.length;
    colorActual = ordenColores[indice];
    cambiarLuz(colorActual);
    establecerTiempo(colorActual);
}

function establecerTiempo(color) {
    let tiempo;
    if (color === "red") {
        tiempo = parseInt(document.getElementById("tiempoRojo").value) || 1;
    } else if (color === "yellow") {
        tiempo = parseInt(document.getElementById("tiempoAmarillo").value) || 1;
    } else if (color === "green") {
        tiempo = parseInt(document.getElementById("tiempoVerde").value) || 1;
    }
    tiempoRestante = tiempo;
    document.getElementById("contador").textContent = tiempoRestante;
}

function cambiarLuz(color) {
    quitarLuces();
    document.getElementById(color).classList.add("active");

    if (color === "green") {
        carSpeed = 8; // rápido
    } else if (color === "yellow") {
        carSpeed = 8; // sigue rápido, pero reducimos cerca del cruce (en moverCarro)
    } else if (color === "red") {
        carSpeed = 8; // igual de rápido, pero lo detenemos en la línea
    }
}

function quitarLuces() {
    document.querySelectorAll(".luz").forEach(l => l.classList.remove("active"));
}

// Eventos
document.getElementById("startBtn").addEventListener("click", iniciarSemaforo);
document.getElementById("stopBtn").addEventListener("click", detenerSemaforo);
document.getElementById("resetBtn").addEventListener("click", reiniciarSemaforo);
document.getElementById("stepBtn").addEventListener("click", avanzarColor);

let car = document.getElementById("car");
let carPosition = 0;
let carSpeed = 0; // píxeles por ciclo de intervalo

// 🔹 Posición del cruce
let crosswalkPosition = 500; // donde dibujaste el cruce peatonal
let stopLine = crosswalkPosition - 70; // punto donde el carro se detiene

function moverCarro() {
    // Si está en amarillo y cerca del cruce, baja velocidad
    if (colorActual === "yellow" && carPosition >= stopLine - 50 && carPosition < stopLine) {
        carPosition += 3; // más lento
    } 
    // Si está en rojo y llega a la línea, se detiene
    else if (colorActual === "red" && carPosition >= stopLine) {
        carPosition = stopLine;
        carSpeed = 0;
    } 
    // En verde (y en general) avanza normal
    else {
        carPosition += carSpeed;
    }

    //  Reinicio si pasa del final
    if (carPosition > 600) {
        carPosition = -60; // reinicia al inicio
    }

    car.style.left = carPosition + "px";
}

// Animación continua del carro
setInterval(moverCarro, 50);
