
const currentOperand = document.getElementById("current-operand");
const previousOperand = document.getElementById("previous-operand");

const buttons = document.querySelector(".buttons");

let current = "0";
let previous = "";
let operator = null;
let shouldReset = false;

function updateDisplay() {

    currentOperand.textContent = current;

    previousOperand.textContent =
        operator ? `${previous} ${operator}` : "";

}

function appendNumber(number) {

    if (current === "Error") current = "0";

    if (number === "." && current.includes(".")) return;

    if (shouldReset) {
        current = number === "." ? "0." : number;
        shouldReset = false;
    }

    else if (number === "." && current === "0") {
        current = "0.";
    }

    else if (current === "0") {
        current = number;
    }

    else {
        current += number;
    }

    updateDisplay();

}

function chooseOperator(op) {

    if (current === "Error") return;

    if (operator && !shouldReset) {
        calculate();
    }

    previous = current;
    operator = op;
    shouldReset = true;

    updateDisplay();

}

function calculate() {

    if (!operator || shouldReset) return;

    const a = Number(previous);
    const b = Number(current);

    let result;

    switch (operator) {

        case "+":
            result = a + b;
            break;

        case "-":
            result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":
            if (b === 0) {
                current = "Error";
                previous = "";
                operator = null;
                shouldReset = true;
                updateDisplay();
                return;
            }

            result = a / b;
            break;

    }

    if (!Number.isFinite(result)) {
        current = "Error";
    }

    else {
        current = String(Number(result.toPrecision(12)));
    }

    previous = "";
    operator = null;
    shouldReset = true;

    updateDisplay();

}

function clearCalculator() {

    current = "0";
    previous = "";
    operator = null;
    shouldReset = false;

    updateDisplay();

}

function deleteNumber() {

    if (shouldReset || current === "Error") {
        current = "0";
        shouldReset = false;
    }

    else {
        current = current.length > 1
            ? current.slice(0, -1)
            : "0";
    }

    updateDisplay();

}

buttons.addEventListener("click", (e) => {

    const button = e.target.closest("button");

    if (!button) return;

    if (button.dataset.number !== undefined) {
        appendNumber(button.dataset.number);
    }

    if (button.dataset.operator) {
        chooseOperator(button.dataset.operator);
    }

    if (button.dataset.action === "clear") {
        clearCalculator();
    }

    if (button.dataset.action === "delete") {
        deleteNumber();
    }

    if (button.dataset.action === "calculate") {
        calculate();
    }

});



document.addEventListener("keydown", (e) => {

    if (/^[0-9.]$/.test(e.key)) {
        appendNumber(e.key);
    }

    if (["+", "-", "*", "/"].includes(e.key)) {
        chooseOperator(e.key);
    }

    if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        calculate();
    }

    if (e.key === "Backspace") {
        deleteNumber();
    }

    if (e.key === "Escape") {
        clearCalculator();
    }

});

updateDisplay();
