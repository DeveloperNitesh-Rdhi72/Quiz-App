const question1 = document.querySelector("p");
const options = document.querySelectorAll("li");
const button = document.querySelector("button");
const cont = document.querySelector(".ques-ans");
const summary = document.querySelector(".summary");

let i = 0;
let score = 0;

showquiz(i);

button.addEventListener("click", () => {
    if (i < questions.length) {
        summary.classList.add("hide");
        cont.classList.remove("hide");
        startquiz();
        resetoptions();
    }
    else{
        button.innerHTML = "Submit"
        submitquiz()
        i = 0
    }

});

function startquiz() {
    button.innerHTML = "Next"
    button.style.display = "block";
    button.style.display = "none";
    showquiz();
}

function showquiz() {
    let qn = i + 1
    question1.innerHTML = qn + ". " + questions[i].question;
    let j = 0
    options.forEach(option => {
        option.textContent = questions[i].answers[j].text
        option.classList.add(questions[i].answers[j].correct);
        j++
    })
};

options.forEach(option => {
    option.addEventListener("click", (e) => {
        if (e.target.classList.contains("true")) {
            score++
        }
        options.forEach(opt => {
            if (opt.classList.contains("true")) {
                opt.classList.add("correct")
            }
            else {
                opt.classList.add("wrong")
            }
            opt.classList.remove("true");
            opt.classList.remove("false");
        })

        i++;
        button.style.display = "block"
    })
})

function resetoptions() {
    options.forEach(option => {
        option.classList.remove("correct");
        option.classList.remove("wrong");
    })
}

function submitquiz() {
    cont.classList.add("hide")
    summary.classList.remove("hide");
    summary.innerHTML = `you scored ${score} out of ${questions.length}!`
    button.style.display = "block"
    button.innerHTML = "Play Again"
    score = 0
}