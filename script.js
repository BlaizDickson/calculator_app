let display = document.getElementById('display');
let currentInput = '';
let operation = '';
let firstOperand = '';

function appendToDisplay(value) {
    currentInput += value;
    display.value = currentInput;
}

function setOperation(op) {
    if (currentInput === '') return;
    if (firstOperand === '') {
        firstOperand = currentInput;
    } else if (operation) {
        calculateResult();
    }
    operation = op;
    currentInput = '';
}

function calculateResult() {
    if (firstOperand === '' || currentInput === '') return;
    let result;
    const secondOperand = currentInput;

    switch (operation) {
        case '+':
            result = parseFloat(firstOperand) + parseFloat(secondOperand);
            break;
        case '-':
            result = parseFloat(firstOperand) - parseFloat(secondOperand);
            break;
        case '*':
            result = parseFloat(firstOperand) * parseFloat(secondOperand);
            break;
        case '/':
            result = parseFloat(firstOperand) / parseFloat(secondOperand);
            break;
        default:
            return;
    }

    display.value = result;
    currentInput = '';
    firstOperand = result;
    operation = '';
}

function clearDisplay() {
    display.value = '';
    currentInput = '';
    firstOperand = '';
    operation = '';
}