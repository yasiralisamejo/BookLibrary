let age = 25; 
let dayOfWeek = 3; 

let basePrice;
if (age >= 0 && age <= 12) {
  basePrice = 8;
} else if (age >= 13 && age <= 59) {
  basePrice = 12;
} else if (age >= 60) {
  basePrice = 10;
} else {
  console.log("Invalid age");
  basePrice = 0;
}

// Step 3: Use a switch statement to apply the day-specific discount
let discount = 0;
switch (dayOfWeek) {
  case 1:
  case 2: 
  case 3: 
    discount = 2;
    break;
  case 4:
    discount = 1;
    break;
  case 5: 
  case 6: 
  case 7: 
    discount = 0;
    break;
  default:
    console.log("Invalid day of the week");
    discount = 0;
}

let finalPrice = basePrice - discount;

 
console.log(`Original Price: ${basePrice}`);
console.log(`Discount : ${discount}`);
console.log(`Final Price: ${finalPrice}`);




// =============================================2=================================
function generatePyramid(rows) {
    if (rows < 1 || rows > 9) {
      console.log("Please enter a number of rows between 1 and 9.");
      return;
    }
  
    for (let i = 1; i <= rows; i++) {
      let rowPattern = '';
      for (let j = 1; j <= i; j++) {
        rowPattern += j + ' ';
      }
      console.log(rowPattern.trim());
    }
}
  
// Example usage:
let numberOfRows = 5;  
generatePyramid(numberOfRows);

    add more content file one 
    






