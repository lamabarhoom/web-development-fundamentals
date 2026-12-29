let expression = "0";

function updateUI() {
    const displayElement = document.getElementById('display');
    displayElement.innerText = expression;
}

function isOperator(char) {
    return ['+', '-', '*', '/'].includes(char);
}

function getCurrentNumber() {
    const parts = expression.split(/[+\-*/]/);
    return parts[parts.length - 1] || "";
}

function addValue(val) {
    if (expression === "Error") expression = "0";

    if (val === '.') {
        const currentNumber = getCurrentNumber();
        if (currentNumber.includes('.')) return;
    }

    if (isOperator(val)) {
        const lastChar = expression.slice(-1);
        
        if (expression === "0") {
            if (val === '-') expression = '-';
            updateUI();
            return;
        }

        if (isOperator(lastChar) || lastChar === '.') {
            expression = expression.slice(0, -1) + val;
            updateUI();
            return;
        }
    }

    if (val === '%' && expression !== '0') {
        const lastChar = expression.slice(-1);
        if (isOperator(lastChar) || lastChar === '.') return;
        expression += '%';
        updateUI();
        return;
    }

    if (expression === "0" && val !== '.' && !isOperator(val)) {
        expression = val;
    } else {
        expression += val;
    }

    updateUI();
}

function clearScreen() {
    expression = "0";
    updateUI();
}

function backspace() {
    expression = expression.length > 1 ? expression.slice(0, -1) : "0";
    updateUI();
}

function runCalculation() {
    try {
        if (expression === "Error") return;

        let safeExpression = expression.replace(/%/g, '/100');
        
        safeExpression = safeExpression.replace(/[^0-9+\-*/().]/g, '');

        if (!safeExpression || /[+\-*/.]$/.test(safeExpression)) {
            expression = "Error";
            updateUI();
            return;
        }

        const result = Function(`"use strict"; return (${safeExpression})`)();
        
        expression = Number.isFinite(result) ? result.toString() : "Error";
    } catch (e) {
        expression = "Error";
    }
    updateUI();
}

const quizQuestions = [
    {
        question: "Which language provides the 'Muscles' of a webpage?",
        options: ["HTML", "CSS", "JavaScript"],
        correctIndex: 2
    },
    {
        question: "JavaScript was created by Brendan Eich in how many days?",
        options: ["10 days", "100 days", "10 months"],
        correctIndex: 0
    },
    {
        question: "Which of these is a 'falsy' value in JS?",
        options: ["'false'", "0", "[]"],
        correctIndex: 1
    }
];

function runQuizTask() {
    let score = 0;

    console.log("%c--- Task 04: Quiz Questions (Looping) ---", "color: #fbbf24; font-weight: bold;");

    quizQuestions.forEach((item, index) => {
        console.log(`Question ${index + 1}: ${item.question}`);
        
        item.options.forEach((opt, i) => {
            console.log(`   [${i}] ${opt}`);
    });

        if (item.correctIndex !== undefined) {
            score++; 
        }
    });

    console.log(`%cQuiz Score Calculation: ${score} / ${quizQuestions.length}`, "color: #4ade80;");
}

updateUI();
runQuizTask();