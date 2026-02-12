const display = document.getElementById('display');
const clearBtn = document.getElementById('clear');
const deleteBtn = document.getElementById('delete');
const equalsBtn = document.getElementById('equals');
const number = document.querySelectorAll('.num');
const operator = document.querySelectorAll('.operator');
        
let currentInput = '0';
let operatorValue = null;
let previousInput = null;

number.forEach(num => {
    num.addEventListener('click', () => {
        if(currentInput === '0') {
            currentInput = num.textContent;
        } else {
            currentInput += num.textContent;
        }
        display.textContent = currentInput;
    })
})

operator.forEach(opt => {
    opt.addEventListener('click', () => {
        operatorValue = opt.textContent;
        previousInput = currentInput;
        currentInput = '0';
        display.textContent = opt.textContent;
    })
})

clearBtn.addEventListener('click', () => {
    currentInput = '0';
    operatorValue = null;
    previousInput = null;
    display.textContent = '0';
})

deleteBtn.addEventListener('click', () => {
    if (currentInput.length === 1) {
        display.textContent = '0';
    } else {
        currentInput = currentInput.slice(0, -1);
        display.textContent = currentInput;
    }
})

equalsBtn.addEventListener('click', () => {
    let result;
    let previousValue = parseFloat(previousInput);
    let currentValue = parseFloat(currentInput);

    switch(operatorValue) {
        case '+' : result =  previousValue + currentValue; break;
        case '-' : result = previousValue - currentValue; break;
        case '×': result = previousValue * currentValue; break;
        case '÷': result = previousValue / currentValue; break;
    }

    currentInput = result.toString();
    display.textContent = currentInput;
    operatorValue = null;
    previousInput = null;
})
