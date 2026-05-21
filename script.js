const questions = [
    {
        question: "Was interessiert dich am meisten?",
        answers: [
            { text: "🎨 Design & Kreativität", result: "Mediengestaltung 🎨" },
            { text: "💻 Technik & Programmieren", result: "Medieninformatik 💻" },
            { text: "🎬 Filme & Medien", result: "Film & Medien 🎬" }
        ]
    },
    {
        question: "Wie arbeitest du am liebsten?",
        answers: [
            { text: "Visuell & kreativ", result: "Mediengestaltung 🎨" },
            { text: "Logisch & technisch", result: "Medieninformatik 💻" },
            { text: "Mit Storytelling", result: "Film & Medien 🎬" }
        ]
    },
    {
        question: "Was würdest du am liebsten erstellen?",
        answers: [
            { text: "Poster, Logos oder Layouts", result: "Mediengestaltung 🎨" },
            { text: "Apps, Websites oder Games", result: "Medieninformatik 💻" },
            { text: "Videos, Clips oder Stories", result: "Film & Medien 🎬" }
        ]
    },
    {
        question: "Was klingt für dich spannender?",
        answers: [
            { text: "Farben, Typografie & Design", result: "Mediengestaltung 🎨" },
            { text: "Code, Interaktion & Technik", result: "Medieninformatik 💻" },
            { text: "Kamera, Schnitt & Medienproduktion", result: "Film & Medien 🎬" }
        ]
    },
    {
        question: "Was beschreibt dich am besten?",
        answers: [
            { text: "Ich denke gerne in Bildern", result: "Mediengestaltung 🎨" },
            { text: "Ich löse gerne technische Probleme", result: "Medieninformatik 💻" },
            { text: "Ich erzähle gerne Geschichten", result: "Film & Medien 🎬" }
        ]
    }
];

let currentQuestion = 0;
let results = [];

function startQuiz() {
    currentQuestion = 0;
    results = [];
    showQuestion();
}

function showQuestion() {
    const quiz = document.getElementById("quiz");
    const progress = document.getElementById("progress");

progress.innerHTML = `STEP ${currentQuestion + 1} / ${questions.length}`;
    const current = questions[currentQuestion];

    let answersHTML = "";

    current.answers.forEach(answer => {
        answersHTML += `
            <button onclick="selectAnswer('${answer.result}')">
                ${answer.text}
            </button>
        `;
    });

    quiz.innerHTML = `
        <h2>${current.question}</h2>
        ${answersHTML}
    `;
}

function selectAnswer(result) {
    results.push(result);
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const progress = document.getElementById("progress");
    progress.innerHTML = "Ergebnis";

    const counts = {};

    results.forEach(result => {
        counts[result] = (counts[result] || 0) + 1;
    });

    let finalResult = "";
    let highest = 0;

    for (let result in counts) {
        if (counts[result] > highest) {
            highest = counts[result];
            finalResult = result;
        }
    }

    let description = "";
let jobs = "";

if (finalResult === "Mediengestaltung 🎨") {
    description =
    "Du liebst kreative Ideen, visuelles Design und Storytelling.";

    jobs =
    "Mögliche Bereiche: Grafikdesign, Branding, UX/UI, Werbung";
}

if (finalResult === "Medieninformatik 💻") {
    description =
    "Du kombinierst Technik mit kreativen digitalen Lösungen.";

    jobs =
    "Mögliche Bereiche: Webentwicklung, Games, Apps, UX/UI";
}

if (finalResult === "Film & Medien 🎬") {
    description =
    "Du interessierst dich für Medien, Videos und kreative Produktionen.";

    jobs =
    "Mögliche Bereiche: Filmproduktion, Schnitt, Content Creation";
}

document.getElementById("quiz").innerHTML = `
    <div class="result">

        <h2>Dein Match:</h2>

        <h1>${finalResult}</h1>

        <p>${description}</p>

        <p>
            <strong>Spätere Berufsfelder:</strong><br>
            ${jobs}
        </p>

        <button onclick="startQuiz()">
            Nochmal starten
        </button>

    </div>
`;
}