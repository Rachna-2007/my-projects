const questions = [
{
question:"Which language is used for web development?",
answers:[
{text:"Java",correct:false},
{text:"Python",correct:false},
{text:"JavaScript",correct:true},
{text:"C++",correct:false}
]
},
{
question:"Which HTML tag is used for headings?",
answers:[
{text:"<h1>",correct:true},
{text:"<p>",correct:false},
{text:"<div>",correct:false},
{text:"<span>",correct:false}
]
},
{
question:"Which CSS property changes text color?",
answers:[
{text:"font-size",correct:false},
{text:"background",correct:false},
{text:"color",correct:true},
{text:"margin",correct:false}
]
}
];

const questionElement=document.getElementById("question");
const answerButtons=document.getElementById("answer-buttons");
const nextButton=document.getElementById("next-btn");

let currentQuestionIndex=0;
let score=0;

function startQuiz(){
currentQuestionIndex=0;
score=0;
nextButton.innerHTML="Next";
showQuestion();
}

function showQuestion(){
resetState();

let currentQuestion=questions[currentQuestionIndex];
questionElement.innerHTML=currentQuestion.question;

currentQuestion.answers.forEach(answer=>{
const button=document.createElement("button");
button.innerHTML=answer.text;
button.classList.add("btn");
answerButtons.appendChild(button);

if(answer.correct){
button.dataset.correct=answer.correct;
}

button.addEventListener("click",selectAnswer);
});
}

function resetState(){
nextButton.style.display="none";

while(answerButtons.firstChild){
answerButtons.removeChild(answerButtons.firstChild);
}
}

function selectAnswer(e){
const selectedBtn=e.target;
const isCorrect=selectedBtn.dataset.correct==="true";

if(isCorrect){
selectedBtn.classList.add("correct");
score++;
}else{
selectedBtn.classList.add("wrong");
}

Array.from(answerButtons.children).forEach(button=>{
if(button.dataset.correct==="true"){
button.classList.add("correct");
}
button.disabled=true;
});

nextButton.style.display="block";
}

function showScore(){
resetState();
questionElement.innerHTML=`You scored ${score} out of ${questions.length}!`;
nextButton.innerHTML="Play Again";
nextButton.style.display="block";
}

function handleNextButton(){
currentQuestionIndex++;

if(currentQuestionIndex<questions.length){
showQuestion();
}else{
showScore();
}
}

nextButton.addEventListener("click",()=>{
if(currentQuestionIndex<questions.length){
handleNextButton();
}else{
startQuiz();
}
});

startQuiz();