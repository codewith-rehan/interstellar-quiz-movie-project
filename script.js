const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const startBtn = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const resultScreen = document.getElementById('result-screen');
const finalScore = document.getElementById('final-score');
const rankTitle = document.getElementById('rank-title');
const restartBtn = document.getElementById('restart-btn');

const questions = [
    {
        question: "how many year pass on Earth for every 1 hour on Miller's planet?",
        options: ["1 years", "7 years", "10 years", "5 years"],
        answer: "7 years"
},
    {
        question: "What is the name of the robot that accompanies Cooper on his journey?",
        options: ["KIPP", "CASE", "TARS", "R2-D2"],
        answer: "TARS"
},
{
        question: "What is the name of the black hole that Cooper and his team must navigate through?",
        options: ["Pantagruel", "Event Horizon", "Gargantua","Lazarus"],
        answer: "Gargantua"
},
{
        question: "What is the name of the planet that Cooper and his team visit first?",
        options: ["Titon", "Eden", "Mars", "Triton"],
        answer: "Triton"
},
{
        question: "What is the name of the scientist who leads the mission to find a new habitable planet?",
        options: ["Dr. Mann", "Dr. Brand", "Dr. Cooper", "Dr. Amelia"],
        answer: "Dr. Brand"
},
{
        question: "What is the name of the wormhole that Cooper and his team must travel through to reach the new planet?",
        options: ["Gargantua", "Event Horizon", "Wormhole X", "Lazarus"],
        answer: "Gargantua"
},
{
        question: "What is the name of the planet that Cooper and his team visit second?",
        options: ["Miller's Planet", "Mann's Planet", "Eden", "Triton"],
        answer: "Mann's Planet"
},
{
        question: "What is the name of the robot that sacrifices itself to save Cooper and his team?",
        options: ["KIPP", "CASE", "TARS", "R2-D2"],
        answer: "CASE"
},
{
        question: "What is the name of the planet that Cooper and his team visit third?",
        options: ["Miller's Planet", "Mann's Planet", "Eden", "Triton"],
        answer: "Eden"
},
{
        question: "What is the name of the character played by Matthew McConaughey?",
        options: ["Cooper", "Brand", "Mann", "TARS"],
        answer: "Cooper"
}
];

let currentQuestionIndex = 0;

const scoreDisplay = document.getElementById('score');
let score = 0;

const timerDisplay = document.getElementById('timer');
let timeLeft = 15;
let timerInterval;

function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    optionsContainer.innerHTML = '';
    clearInterval(timerInterval);
    timeLeft = 15;
    timerDisplay.textContent = timeLeft;
    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                showQuestion();
            } else {
                showResults();
            }
        }
    }, 1000);
    optionsContainer.style.pointerEvents = 'auto';

    currentQuestion.options.forEach(option => {
        const btn = document.createElement('button');
        btn.textContent = option;
        btn.addEventListener('click', () => {
            checkAnswer(option, btn);
        });
        optionsContainer.appendChild(btn);
    });
}
function checkAnswer(selectedOption, btn) {
    clearInterval(timerInterval);
    optionsContainer.style.pointerEvents = 'none';
  const currentQuestion = questions[currentQuestionIndex];
  if (selectedOption === currentQuestion.answer) {
    btn.classList.add('correct');
    score++;
    scoreDisplay.textContent = score;
  } else {
    btn.classList.add('wrong');
  }
  setTimeout(() => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
}, 1000);

}
function showResults() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    finalScore.textContent = "Final score: " + score + "/" + questions.length;
    if (score === questions.length) {
        rankTitle.textContent = "Rank: TARS-Level Genius";
    } else {
        rankTitle.textContent = "Rank: Endurance Ranger";
    }
}
function startGame() {
  currentQuestionIndex = 0;
  score = 0;
  scoreDisplay.textContent = score;
  startScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  showQuestion();
}
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);