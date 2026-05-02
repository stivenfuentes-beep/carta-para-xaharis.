const texto = "Hola 😊\n\nSolo quería decirte que eres una mujer muy linda y encantadora.  tan interesante, que siempre habra tiempo para poderte escuchar y hablar, me gusta ver como te expresas y como brillan tus ojos.\n\n porque es algo q a mi me trae paz,💙..";

let i = 0;

function escribirTexto() {
    if (i < texto.length) {
        document.getElementById("mensaje").innerHTML += texto.charAt(i);
        i++;
        setTimeout(escribirTexto, 35);
    }
}

function abrirCarta() {
    document.querySelector(".sobre").style.display = "none";
    const carta = document.getElementById("carta");
    carta.style.transform = "translate(-50%, -50%) scale(1)";
    escribirTexto();
}

/* Corazones estilo Hello Kitty */
function crearCorazon() {
    const c = document.createElement("div");
    c.classList.add("corazon");

    // detallito tipo moño
    const moño = document.createElement("span");
    c.appendChild(moño);

    c.style.left = Math.random() * 100 + "vw";
    c.style.animationDuration = (Math.random() * 3 + 3) + "s";

    document.body.appendChild(c);

    setTimeout(() => c.remove(), 6000);
}

setInterval(crearCorazon, 250);