// 🎮 Juego 1: Movimiento del Chavito
let personaje = document.getElementById("personaje");
let pos = 10;
document.getElementById("btnMover").onclick = function() {
    pos += 50;
    if (pos > 400) pos = 10;
    personaje.style.left = pos + "px";
};

// 🎯 Juego 2: Atrapa la moneda
let moneda = document.getElementById("moneda");
let puntaje = 0;

moneda.onclick = function() {
    puntaje++;
    document.getElementById("puntaje").innerText = puntaje;
    moverMoneda();
};

function moverMoneda() {
    let x = Math.random() * 200 + 50;
    let y = Math.random() * 150 + 50;
    moneda.style.left = x + "px";
    moneda.style.top = y + "px";
}
setInterval(moverMoneda, 2000);

// 🧠 Juego 3: Memoria
const emojis = ["🍎","🍌","🍒","🍉","🍎","🍌","🍒","🍉"];
let cartas = [];
let volteadas = [];
let memoriaDiv = document.getElementById("memoria");

emojis.sort(() => Math.random() - 0.5);

emojis.forEach((emoji, i) => {
    let carta = document.createElement("div");
    carta.classList.add("carta");
    carta.dataset.valor = emoji;
    carta.innerText = "❓";
    carta.onclick = function() {
        if (volteadas.length < 2 && !volteadas.includes(carta)) {
            carta.innerText = emoji;
            volteadas.push(carta);
            if (volteadas.length === 2) verificarCartas();
        }
    };
    memoriaDiv.appendChild(carta);
});

function verificarCartas() {
    let [c1, c2] = volteadas;
    if (c1.dataset.valor === c2.dataset.valor) {
        c1.style.background = "#8cff98";
        c2.style.background = "#8cff98";
    } else {
        setTimeout(() => {
            c1.innerText = "❓";
            c2.innerText = "❓";
        }, 600);
    }
    volteadas = [];
}

// 🎲 Juego 4: Adivina el número
let secreto = Math.floor(Math.random() * 20) + 1;

function adivinar() {
    let num = parseInt(document.getElementById("numero").value);
    let res = document.getElementById("resultado");

    if (isNaN(num)) {
        res.innerText = "⚠️ Ingresa un número válido.";
        return;
    }
    if (num === secreto) {
        res.innerText = "🎉 ¡Correcto! El número era " + secreto;
        secreto = Math.floor(Math.random() * 20) + 1; // Nuevo número
    } else if (num < secreto) {
        res.innerText = "🔼 Es mayor que " + num;
    } else {
        res.innerText = "🔽 Es menor que " + num;
    }
}