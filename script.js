// Array database holding objects of question structures
const quizDatabase = [
    {
        question: "Which cloud service model provides OS, database runtime, and development tools over the internet without infrastructure management?",
        options: ["IaaS (Infrastructure as a Service)", "PaaS (Platform as a Service)", "SaaS (Software as a Service)", "FaaS (Function as a Service)"],
        correct: "PaaS (Platform as a Service)"
    },
    {
        question: "What is the primary benefit of utilizing LocalStorage inside the browser?",
        options: ["Securing sensitive user passwords encrypted", "Storing data that persists even after closing or refreshing the browser", "Speeding up backend database query calculations", "Allowing cross-origin requests to pass through CORS errors"],
        correct: "Storing data that persists even after closing or refreshing the browser"
    },
    {
        question: "Which concept explains JavaScript's ability to call functions before they are explicitly declared in the code timeline?",
        options: ["Hoisting", "Closures", "Prototypal Inheritance", "Event Bubbling"],
        correct: "Hoisting"
    },
    {
        question: "In the MERN stack architecture, what primary role does Express.js perform?",
        options: ["Serving as the non-relational document schema database", "Rendering reactive visual layout changes directly to users", "Handling server-side HTTP logic routing and middleware tracking", "Compiling JavaScript bundles directly into machine bytecode"],
        correct: "Handling server-side HTTP logic routing and middleware tracking"
    }
];

let currentQuestionIndex = 0;
let score = 0;

const quizBox = document.getElementById('quiz-box');
const scoreBox = document.getElementById('score-box');
const questionText = document.getElementById('question-text');
const answerOptions = document.getElementById('answer-options');
const progressText = document.getElementById('progress-text');
const nextBtn = document.getElementById('next-btn');
const finalScore = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');

function startQuizEngine() {
    currentQuestionIndex = 0;
    score = 0;
    scoreBox.classList.add('hidden');
    quizBox.classList.remove('hidden');
    renderQuestionBlock();
}

function renderQuestionBlock() {
    resetStateContext();
    let currentQuestionData = quizDatabase[currentQuestionIndex];
    
    // Set text metrics
    progressText.innerText = `Question ${currentQuestionIndex + 1} of ${quizDatabase.length}`;
    questionText.innerText = currentQuestionData.question;

    // Map options dynamically by creating elements via JavaScript loops
    currentQuestionData.options.forEach(optionString => {
        const button = document.createElement('button');
        button.innerText = optionString;
        button.classList.add('option-btn');
        button.addEventListener('click', selectAnswerHandler);
        answerOptions.appendChild(button);
    });
}

function resetStateContext() {
    nextBtn.classList.add('hidden');
    nextBtn.disabled = true;
    answerOptions.innerHTML = ""; // Clear out previous question button elements completely
}

function selectAnswerHandler(event) {
    const selectedBtn = event.target;
    const isCorrect = selectedBtn.innerText === quizDatabase[currentQuestionIndex].correct;
    
    if (isCorrect) {
        selectedBtn.classList.add('correct');
        score++;
    } else {
        selectedBtn.classList.add('wrong');
    }

    // Freeze all option buttons so the user cannot click alternative choices after locking an answer
    Array.from(answerOptions.children).forEach(button => {
        button.disabled = true;
        // Visual validation: Highlight the true correct answer if the user clicked the wrong choice
        if (button.innerText === quizDatabase[currentQuestionIndex].correct) {
            button.classList.add('correct');
        }
    });

    nextBtn.classList.remove('hidden');
    nextBtn.disabled = false;
}

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizDatabase.length) {
        renderQuestionBlock();
    } else {
        // End state reached
        quizBox.classList.add('hidden');
        scoreBox.classList.remove('hidden');
        finalScore.innerText = `${score} / ${quizDatabase.length}`;
    }
});

restartBtn.addEventListener('click', startQuizEngine);

// Launch engine initialization immediately
startQuizEngine();