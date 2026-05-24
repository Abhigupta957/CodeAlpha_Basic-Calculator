// Get HTML element where numbers are shown
const display = document.getElementById('display');

// 1. Add a number to the screen
function appendNumber(number) {
    // Prevent adding multiple decimals like "5..5"
    if (number === '.' && display.value.includes('.')) return;
    
    // If the screen shows "0", replace it. Otherwise, add the number to the end.
    if (display.value === '0') {
        display.value = number;
    } else {
        display.value += number;
    }
}

// 2. Add an operator (+, -, *, /) to the screen
function appendOperator(operator) {
    const lastChar = display.value.slice(-1);
    
    // Don't start with an operator (except minus for negative numbers)
    if (display.value === '' && operator !== '-') return;
    
    // Don't allow two operators next to each other (e.g., "++" or "+*")
    if (['+', '-', '*', '/'].includes(lastChar)) {
        display.value = display.value.slice(0, -1) + operator;
    } else {
        display.value += operator;
    }
}

// 3. Clear everything (AC / C)
function clearDisplay() {
    display.value = '';
}

// 4. Delete the very last character (DEL)
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// 5. Calculate the final result
function calculate() {
    try {
        let result = eval(display.value);
        
        // Handle division by zero nicely
        if (result === Infinity || result === -Infinity) {
            display.value = "Error: Div by 0";
        } else {
            // Round off long decimal results
            display.value = Math.round(result * 100000) / 100000;
        }
    } catch (error) {
        // If the user typed something invalid, show Error
        display.value = 'Error';
    }
}

// BONUS: Keyboard Support
window.addEventListener('keydown', (event) => {
    const key = event.key;
    if (!isNaN(key)) appendNumber(key);
    if (['+', '-', '*', '/'].includes(key)) appendOperator(key);
    if (key === 'Enter' || key === '=') calculate();
    if (key === 'Backspace') deleteLast();
    if (key === 'Escape') clearDisplay();
    if (key === '.') appendNumber('.');
});