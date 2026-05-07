function convertir() {
    const segundosInput = document.getElementById("seg");
    let segundos = parseInt(segundosInput.value);
    let s = segundos;
    let horas = Math.floor(s / 3600);
    s = s - horas * 3600;
    let minutos = Math.floor((s % 3600) / 60);
    s = s - minutos * 60;

    alert(`${segundos} segundos corresponden a ${horas} h, ${minutos}m y ${s}s`);
}

function crearBurbuja() {
    const bubble = document.createElement("div");
    bubble.classList.add("bubble");

    // Tamaño aleatorio
    const size = Math.random() * 40 + 10;
    bubble.style.width = size + "px";
    bubble.style.height = size + "px";

    // Posición horizontal aleatoria
    bubble.style.left = Math.random() * window.innerWidth + "px";

    // Duración aleatoria
    bubble.style.animationDuration = (Math.random() * 5 + 3) + "s";

    document.getElementById("bubbles").appendChild(bubble);

    // Eliminar burbuja después de animación
    setTimeout(() => {
        bubble.remove();
    }, 8000);
}

setInterval(crearBurbuja, 200);