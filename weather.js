function reportWeather(temperature) {
    if (temperature >= 30) {
        return "Hot";
    } else if (temperature >= 15 && temperature < 30) {
        return "Moderate";
    } else {
        return "Cold";
    }
}

 
console.log(reportWeather(35));  
console.log(reportWeather(20));  
console.log(reportWeather(10));  



// =======================================.                                                                                   
// Function Expression
// Task: Design a currency converter
// Create a function expression named 'convertCurrency' that converts USD to PKR
// ========================================
const convertCurrency = function(usd) {
    const conversionRate = 287.50; 
    return usd * conversionRate;
};

 
console.log(convertCurrency(10));   
console.log(convertCurrency(50));   









// ====================================================
// Function with Parameters and Arguments
// Task: Build a simple calculator
// Write a function 'calculate' that takes three parameters: two numbers and an operation
// It should perform the operation on the numbers and return the result
// ============================================

function calculate(num1, num2, operation) {
    if (operation === '+') {
        return num1 + num2;
    } else if (operation === '-') {
        return num1 - num2;
    } else if (operation === '*') {
        return num1 * num2;
    } else if (operation === '/') {
        if (num2 !== 0) {
            return num1 / num2;
        } else {
            return 'Error: Division by zero';
        }
    } else {
        return 'Error: Invalid operation';
    }
}

console.log(calculate(10, 5, '+'));  
console.log(calculate(10, 5, '-'));  
console.log(calculate(10, 5, '*'));  
console.log(calculate(10, 5, '/'));  
console.log(calculate(10, 0, '/'));  
console.log(calculate(10, 5, '%'));  


// ==========================================
// Parameter with Default Value
// Task: Implement a greeting function
// Create a function 'greet' that takes a name parameter with a default value of "Guest"
// It should return a greeting message
// ==========================================

 function greet(name ="Guest") {
    return` hello ,${name}! Well come our website `

 }
 console.log(greet("iqra"));
 console.log(greet());
 
 
//     ============================================
//     5. Function with Return Statement
// Task: Create a age verification system for a website
// Implement a function 'verifyAge' that takes age as an argument
// It should return true if age is 18 or above, and false otherwise
// ==================================================


function verifyAge( age) {
    if (age => 18) {
        return true;
    }else{
        return false;
    }
    
}
console.log(verifyAge(20));



// ========================================
// Create a reusable Grade System
// =====================================

function getGrade(scoor) {
    if (scoor >= 90 && scoor <=100) {
        return `A`   
    }else if (scoor >= 80 && scoor <=90){
        return `B`        
    } else if (scoor >= 70 && scoor <=80) {
        return `C`        
    }else if (scoor >= 60 && scoor <=70) {
        return `D`        
    }else if(scoor >= 0 && scoor <=60){
        return `F`        
    }else{
        return `Invalid score `
    }
    
}


console.log(getGrade(95));
