// ========================== VARIABLES GLOBALES ==========================

// Puntaje del jugador
let score = 0;

// Número de experimentos completados
let experimentsCompleted = 0;

// Estado del circuito (encendido o apagado)
let circuitOn = false;

// Pesos de la palanca (izquierda y derecha)
let leverLeft = 1;
let leverRight = 0;

// Índice de la pregunta actual del quiz
let currentQuestion = 0;

// ========================== PREGUNTAS DEL QUIZ ==========================

// Arreglo de objetos con preguntas, opciones y la respuesta correcta
const questions = [
    {
        question: "¿Qué hace que los objetos caigan al suelo?",
        options: ["A) La gravedad ", "B) El viento", "C) La magia", "D) El magnetismo"],
        correct: 0 // posición de la respuesta correcta (0 = primera opción)
    },
    {
        question: "¿Qué necesita un circuito para funcionar?",
        options: ["A) Una batería ", "B) Solo cables", "C) Agua", "D) Imanes"],
        correct: 0
    },
    {
        question: "¿Qué es la fricción?",
        options: ["A) Una fuerza que frena el movimiento ", "B) Un tipo de energía", "C) Luz", "D) Sonido"],
        correct: 0
    }
];

// ========================== CAMBIO DE PESTAÑAS ==========================

// Muestra una sección del experimento según la pestaña seleccionada
function showTab(index) {
    const sections = document.querySelectorAll('.experiment-section');
    const tabs = document.querySelectorAll('.tab');
    
    // Quita la clase 'active' de todas las secciones y pestañas
    sections.forEach(s => s.classList.remove('active'));
    tabs.forEach(t => t.classList.remove('active'));
    
    // Activa solo la pestaña y sección seleccionada
    sections[index].classList.add('active');
    tabs[index].classList.add('active');
}

// ========================== SISTEMA DE PUNTAJE ==========================

// Suma puntos al jugador y cambia su nivel según el puntaje
function updateScore(points) {
    score += points;
    document.getElementById('score').textContent = score;
    
    // Cambia el nivel del jugador según el puntaje alcanzado
    if (score >= 100) {
        document.getElementById('level').textContent = 'Maestro';
    } else if (score >= 50) {
        document.getElementById('level').textContent = 'Experto';
    } else if (score >= 20) {
        document.getElementById('level').textContent = 'Aprendiz';
    }
    
    // Efecto visual con partículas
    createParticles();
}

// Suma 1 al número de experimentos completados
function updateExperiments() {
    experimentsCompleted++;
    document.getElementById('experiments').textContent = experimentsCompleted;
}

// ========================== EFECTO DE PARTÍCULAS ==========================

// Crea una pequeña partícula animada en pantalla
function createParticles() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * window.innerWidth + 'px'; // posición aleatoria
    particle.style.top = window.innerHeight + 'px'; // comienza desde abajo
    document.body.appendChild(particle);
    
    // Elimina la partícula después de 3 segundos
    setTimeout(() => particle.remove(), 3000);
}

// ========================== EXPERIMENTO 1: COHETE ==========================

// Anima el lanzamiento del cohete
function launchRocket() {
    const rocket = document.getElementById('rocket');
    const flame = document.getElementById('flame');
    
    // Muestra la llama y mueve el cohete hacia arriba
    flame.style.opacity = '1';
    rocket.style.bottom = '400px';
    
    // Después de 1 segundo, suma puntos y cuenta el experimento
    setTimeout(() => {
        updateScore(20);
        updateExperiments();
    }, 1000);
}

// Reinicia la posición del cohete
function resetRocket() {
    const rocket = document.getElementById('rocket');
    const flame = document.getElementById('flame');
    
    rocket.style.transition = 'none'; // desactiva transición temporalmente
    rocket.style.bottom = '20px'; // vuelve al suelo
    flame.style.opacity = '0'; // apaga la llama
    
    // Reactiva la animación de movimiento suave
    setTimeout(() => {
        rocket.style.transition = 'bottom 2s ease-in-out';
    }, 50);
}

// ========================== EXPERIMENTO 2: PALANCA ==========================

// Agrega peso a un lado de la palanca
function addWeight(side) {
    if (side > 0) {
        leverLeft++;
        document.getElementById('weightLeft').textContent = leverLeft + 'kg';
    } else {
        leverRight++;
        document.getElementById('weightRight').textContent = leverRight + 'kg';
    }
    
    // Calcula la diferencia de peso y rota la barra
    const bar = document.getElementById('leverBar');
    const diff = leverLeft - leverRight;
    bar.style.transform = `rotate(${diff * 10}deg)`;
    
    // Si hay diferencia de peso, suma puntos y marca experimento
    if (Math.abs(diff) > 0) {
        updateScore(10);
        if (experimentsCompleted < 2) updateExperiments();
    }
}

// Reinicia los valores de la palanca
function resetLever() {
    leverLeft = 1;
    leverRight = 0;
    document.getElementById('weightLeft').textContent = '1kg';
    document.getElementById('weightRight').textContent = '?';
    document.getElementById('leverBar').style.transform = 'rotate(0deg)';
}

// ========================== EXPERIMENTO 3: CIRCUITO ==========================

// Enciende o apaga el circuito
function toggleCircuit() {
    circuitOn = !circuitOn; // cambia el estado
    const bulb = document.getElementById('lightBulb');
    
    if (circuitOn) {
        bulb.classList.add('powered'); // enciende la bombilla
        updateScore(15);
        if (experimentsCompleted < 3) updateExperiments();
    } else {
        bulb.classList.remove('powered'); // apaga la bombilla
    }
}

// ========================== EXPERIMENTO 4: FRICCIÓN ==========================

// Inicia la carrera entre dos autos
function startRace() {
    const car1 = document.getElementById('car1');
    const car2 = document.getElementById('car2');
    
    // Posiciones iniciales
    car1.style.left = '10px';
    car2.style.left = '10px';
    
    // Movimiento de los autos (uno más rápido que otro)
    setTimeout(() => {
        car1.style.left = '700px'; // pista lisa
        car2.style.left = '500px'; // pista rugosa
    }, 100);
    
    // Suma puntos y cuenta el experimento tras la carrera
    setTimeout(() => {
        updateScore(20);
        if (experimentsCompleted < 4) updateExperiments();
    }, 1500);
}

// Reinicia las posiciones de los autos
function resetRace() {
    document.getElementById('car1').style.left = '10px';
    document.getElementById('car2').style.left = '10px';
}

// ========================== EXPERIMENTO 5: QUIZ ==========================

// Verifica si la respuesta seleccionada es correcta o no
function checkAnswer(element, isCorrect) {
    const options = document.querySelectorAll('.quiz-option');
    
    // Desactiva clics en todas las opciones
    options.forEach(opt => {
        opt.style.pointerEvents = 'none';
        if (opt === element) {
            // Marca la respuesta en verde o rojo
            opt.classList.add(isCorrect ? 'correct' : 'wrong');
        }
    });
    
    // Muestra un mensaje según si acertó o no
    if (isCorrect) {
        updateScore(25);
        setTimeout(() => {
            alert('¡Correcto! 🎉');
        }, 300);
    } else {
        setTimeout(() => {
            alert('¡Inténtalo de nuevo! 💪');
        }, 300);
    }
}

// Pasa a la siguiente pregunta del quiz
function nextQuestion() {
    // Cambia el número de pregunta
    currentQuestion = (currentQuestion + 1) % questions.length;
    const q = questions[currentQuestion];
    const container = document.getElementById('quizContainer');
    
    // Inserta nueva pregunta con sus opciones
    container.innerHTML = `
        <h3 style="margin-bottom: 20px;">Pregunta ${currentQuestion + 1}: ${q.question}</h3>
        ${q.options.map((opt, i) => 
            `<div class="quiz-option" onclick="checkAnswer(this, ${i === q.correct})">${opt}</div>`
        ).join('')}
    `;
    
    // Cuenta el experimento si aún no está completo
    if (experimentsCompleted < 6) updateExperiments();
}

// ========================== EFECTO DE INICIO ==========================

// Cuando la página carga, crea partículas iniciales
window.addEventListener('load', () => {
    createParticles();
});
