let category = "";
let level = "";
let timeLeft = 0;
let timerInterval = null;

let currentQuestion = "";
let correctAnswer = 0;

let questionCount = 0;
let score = 0;

let detailLog = [];

const bgm = document.getElementById("bgm");
const winSound = document.getElementById("win");
const timeUpSound = document.getElementById("timeup");

function showScreen(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

function selectCategory(cat) {
    category = cat;
    showScreen("level");
}

function startGame(lvl) {
    level = lvl;
    score = 0;
    questionCount = 0;
    detailLog = [];

    bgm.play();
    nextQuestion();
    showScreen("play");
}

function getRange() {
    if (level === "easy") return [1, 10];
    if (level === "medium") return [5, 30];
    return [10, 70];
}

function nextQuestion() {
    if (questionCount >= 10) { 
        endGame();
        return;
    }

    const [min, max] = getRange();
    let a = rand(min, max);
    let b = rand(min, max);

    if (category === "sub" && b > a) [a, b] = [b, a];
    if (category === "mul") { a = rand(1, 12); b = rand(1, 12); }
    if (category === "div") { b = rand(1, 12); correctAnswer = rand(1, 12); a = b * correctAnswer; }

    if (category === "add") { correctAnswer = a + b; currentQuestion = `${a} + ${b}`; }
    if (category === "sub") { correctAnswer = a - b; currentQuestion = `${a} − ${b}`; }
    if (category === "mul") { correctAnswer = a * b; currentQuestion = `${a} * ${b}`; }
    if (category === "div") { currentQuestion = `${a} ÷ ${b}`; }

    questionCount++;
    document.getElementById("question").textContent = currentQuestion;
    document.getElementById("progress").textContent = `Soal ke-${questionCount}`;

    renderOptions();
    startTimer();
}

function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function renderOptions() {
    const opt = [];
    opt.push(correctAnswer);

    while (opt.length < 4) {
        let fake = correctAnswer + rand(-10, 10);
        if (!opt.includes(fake) && fake >= 0) opt.push(fake);
    }

    opt.sort(() => Math.random() - 0.5);

    const wrap = document.getElementById("options");
    wrap.innerHTML = "";
    opt.forEach(o => {
        const btn = document.createElement("button");
        btn.textContent = o;
        btn.onclick = () => answerQuestion(o);
        wrap.appendChild(btn);
    });
}

function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 20;
    updateTimerDisplay();

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timeUpSound.play();
            logDetail("Waktu habis");
            nextQuestion();
        }
    }, 1000);
}

function updateTimerDisplay() {
    document.getElementById("timer").textContent = `Waktu: 00:${String(timeLeft).padStart(2, "0")}`;
}

function answerQuestion(ans) {
    clearInterval(timerInterval);
    if (ans === correctAnswer) {
        score += 10;
        winSound.play();
        logDetail(`Benar (${currentQuestion}) = ${correctAnswer}`);
    } else {
        score -= 5;
        timeUpSound.play();
        logDetail(`Salah (${currentQuestion}) → Jawaban benar: ${correctAnswer}`);
    }
    nextQuestion();
}

function logDetail(text) {
    detailLog.push(`<p>• ${text}</p>`);
}

function endGame() {
    clearInterval(timerInterval);
    bgm.pause();
    bgm.currentTime = 0;

    document.getElementById("resultTitle").textContent = "Game Selesai!";
    document.getElementById("scoreDisplay").textContent = `Skor Akhir: ${score}`;
    document.getElementById("detail").innerHTML = detailLog.join("");

    showScreen("result");
}

function goHome() {
    bgm.pause();
    showScreen("home");
}
