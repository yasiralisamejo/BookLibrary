function calculator(operation, num1, num2) {
    switch (operation) {
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*':
            return num1 * num2;
        case '/':
            if (num2 !== 0) {
                return num1 / num2;
            } else {
                return 'Error: Division by zero';
            }
        default:
            return 'Error: Invalid operation';
    }
}

 
console.log(calculator('+', 10, 5));        
console.log(calculator('-', 10, 5));   
console.log(calculator('multiply', 10, 5));   
console.log(calculator('divide', 10, 5));     
console.log(calculator('divide', 10, 0));     
console.log(calculator('mod', 10, 5));         

