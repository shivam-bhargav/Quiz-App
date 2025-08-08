const questions = [
    {
    question:"Which is largest animal in the world?",
    answers:[
                {text:"Shark", correct:false},
                {text:"Blue whale", correct:true},
                {text:"Elephant", correct:false},
                {text:"Giraffe", correct:false}

            ]
    },
    {
    question:"Which is the smallest country in the world?",
    answers:[
                {text:"Vatican City", correct:true},
                {text:"Bhutan", correct:false},
                {text:"Nepal", correct:false},
                {text:"Shri Lanka", correct:false}

            ]
    },
    {
    question:"Which is the largest desert in the world?",
    answers:[
                {text:"Kalahari", correct:false},
                {text:"Gobi", correct:false},
                {text:"Sahara", correct:false},
                {text:"Antarctica", correct:true}

            ]
    },
    {
    question:"Which is the smallest continent in the world?",
    answers:[
                {text:"Asia", correct:false},
                {text:"Australia", correct:true},
                {text:"Arctic", correct:false},
                {text:"Africa", correct:false}

            ]
    }
];

const questionElement = document.getElementById("question");
const answerBtn = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score =0;
    nextBtn.innerHTML = "Next";
    showQuestion();
}
function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNum = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNum + ". "+ currentQuestion.question;

    currentQuestion.answers.forEach((value)=>{
        const button = document.createElement("button");
        button.innerHTML = value.text;
        button.classList.add("btn");
        answerBtn.appendChild(button);
        if(value.correct){
            button.dataset.correct = value.correct;
        }
        button.addEventListener("click",selectAnswer);
    });
}
function resetState(){
    nextBtn.style.display = "none";
    while(answerBtn.firstElementChild){
        answerBtn.removeChild(answerBtn.firstElementChild);
    }
}
function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerBtn.children).forEach(button1 =>{
        if(button1.dataset.correct === "true"){
            button1.classList.add("correct");
        }
        button1.disabled = true;
    });
    nextBtn.style.display = "block"; 
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`
    nextBtn.innerHTML - "Play again";
    nextBtn.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}
nextBtn.addEventListener("click",(e)=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }

})
startQuiz();