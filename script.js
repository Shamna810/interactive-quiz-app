const questions = [
  { question: "Which HTML tag links an external JavaScript file?", answers: [{ text: "<script>", correct: true }, { text: "<js>", correct: false }, { text: "<link>", correct: false }, { text: "<javascript>", correct: false }] },
  { question: "What does CSS stand for?", answers: [{ text: "Computer Style Sheets", correct: false }, { text: "Cascading Style Sheets", correct: true }, { text: "Creative Style System", correct: false }, { text: "Colorful Style Syntax", correct: false }] },
  { question: "Which method adds an element to the end of a JS array?", answers: [{ text: "shift()", correct: false }, { text: "unshift()", correct: false }, { text: "push()", correct: true }, { text: "pop()", correct: false }] },
  { question: "Which Git command uploads local commits to GitHub?", answers: [{ text: "git pull", correct: false }, { text: "git commit", correct: false }, { text: "git push", correct: true }, { text: "git clone", correct: false }] }
];
const questionEl = document.getElementById("question"), answerButtonsEl = document.getElementById("answer-buttons"), nextBtn = document.getElementById("next-btn"), progressEl = document.getElementById("progress"), scoreEl = document.getElementById("score-display");
let currentIndex = 0, score = 0;
function startQuiz() { currentIndex = 0; score = 0; scoreEl.textContent = "Score: 0"; nextBtn.textContent = "Next Question"; showQuestion(); }
function showQuestion() {
  resetState(); const current = questions[currentIndex]; progressEl.textContent = `Question ${currentIndex + 1} of ${questions.length}`; questionEl.textContent = current.question;
  current.answers.forEach(a => { const btn = document.createElement("button"); btn.textContent = a.text; btn.classList.add("btn"); if (a.correct) btn.dataset.correct = "true"; btn.addEventListener("click", selectAnswer); answerButtonsEl.appendChild(btn); });
}
function resetState() { nextBtn.classList.add("hide"); while (answerButtonsEl.firstChild) answerButtonsEl.removeChild(answerButtonsEl.firstChild); }
function selectAnswer(e) {
  const btn = e.target; if (btn.dataset.correct === "true") { btn.classList.add("correct"); score++; scoreEl.textContent = `Score: ${score}`; } else { btn.classList.add("wrong"); }
  Array.from(answerButtonsEl.children).forEach(b => { if (b.dataset.correct === "true") b.classList.add("correct"); b.disabled = true; }); nextBtn.classList.remove("hide");
}
nextBtn.addEventListener("click", () => { if (currentIndex < questions.length - 1) { currentIndex++; showQuestion(); } else if (nextBtn.textContent === "Restart Quiz") { startQuiz(); } else { showScore(); } });
function showScore() { resetState(); progressEl.textContent = "Completed"; questionEl.textContent = `You scored ${score} out of ${questions.length}!`; nextBtn.textContent = "Restart Quiz"; nextBtn.classList.remove("hide"); }
startQuiz();
