document.addEventListener('DOMContentLoaded', () => {
    const display = document.querySelector('.display');
    const buttons = document.querySelectorAll('.button');

    let currentInput = '0';
    let previousInput = '';
    let operator = null;
    let resetDisplay = false;

    function updateDisplay() {
        display.textContent = currentInput;
    }

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const buttonText = button.textContent;

            if (button.classList.contains('number')) {
                if (resetDisplay) {
                    currentInput = buttonText;
                    resetDisplay = false;
                } else {
                    currentInput = currentInput === '0' ? buttonText : currentInput + buttonText;
                }
            } else if (button.classList.contains('decimal')) {
                if (resetDisplay) {
                    currentInput = '0.';
                    resetDisplay = false;
                } else if (!currentInput.includes('.')) {
                    currentInput += '.';
                }
            } else if (button.classList.contains('operator')) {
                if (operator !== null && !resetDisplay) {
                    calculate();
                }
                previousInput = currentInput;
                operator = buttonText;
                resetDisplay = true;
            } else if (button.classList.contains('equals')) {
                if (operator !== null) {
                    calculate();
                    operator = null;
                    previousInput = '';
                }
            } else if (button.classList.contains('clear')) {
                currentInput = '0';
                previousInput = '';
                operator = null;
                resetDisplay = false;
            }

            updateDisplay();
        });
    });

    function calculate() {
        let result;
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);

        if (isNaN(prev) || isNaN(current)) return;

        switch (operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case 'x':
                result = prev * current;
                break;
            case '÷':
                result = prev / current;
                break;
            default:
                return;
        }

        currentInput = result.toString();
        resetDisplay = true;
    }

    updateDisplay(); // Initialize display
});