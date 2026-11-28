var quizQuestions = [
{ question: "What is the capital of India?", answer: "delhi" },
{ question: "Which language runs in the browser?", answer: "javascript" },
{ question: "How many days are there in a week?", answer: "7" },
{ question: "Which planet is known as the Red Planet?", answer: "mars" },
{ question: "What does CSS stand for? (Cascading Style ...)", answer: "sheets" }
];

function runQuiz() {
var score = 0;
for (var i = 0; i < quizQuestions.length; i++) {
var question = quizQuestions[i].question;
var correctAnswer = quizQuestions[i].answer;
var userAnswer = prompt(question);
userAnswer = userAnswer.toLowerCase().trim();
if (userAnswer === correctAnswer) {
score++;
alert("Correct!");
} else {
alert("Wrong! The correct answer is " + correctAnswer);
}
}
alert("Your final score is " + score + " out of " + quizQuestions.length);
}

runQuiz();