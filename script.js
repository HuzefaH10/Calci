function calculate(operation) {
    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');
    const resultElement = document.getElementById('result');

    const num1 = parseFloat(num1Input.value);
    const num2 = parseFloat(num2Input.value);

    // Reset error styling
    resultElement.classList.remove('error');

    if (isNaN(num1) || isNaN(num2)) {
        resultElement.innerText = 'Please enter valid numbers';
        resultElement.classList.add('error');
        return;
    }

    let result = 0;

    switch (operation) {
        case 'add':
            result = num1 + num2;
            break;
        case 'subtract':
            result = num1 - num2;
            break;
        case 'multiply':
            result = num1 * num2;
            break;
        case 'divide':
            if (num2 === 0) {
                resultElement.innerText = 'Cannot divide by zero';
                resultElement.classList.add('error');
                return;
            }
            result = num1 / num2;
            break;
    }

    // Format result to handle floating point precision issues and long decimals
    // 8 decimal places max, removing trailing zeros
    const formattedResult = parseFloat(result.toFixed(8));
    
    resultElement.innerText = `Result: ${formattedResult}`;
}

// Add event listeners to allow pressing Enter to calculate (defaults to add)
document.getElementById('num1').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('num2').focus();
    }
});

document.getElementById('num2').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        calculate('add');
    }
});
