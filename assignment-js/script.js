// ===== Assignment 7: JS Challenges =====

// 1. Personalized Greeting
function q1() {
  let name = prompt("Enter your name:");
  let age = Number(prompt("Enter your age:"));
  let birthYear = new Date().getFullYear() - age;
  console.log(
    "Hello " +
      name +
      "! You are " +
      age +
      " years old and you were born around " +
      birthYear,
  );
}

// 2. Currency Converter
function q2() {
  let egp = Number(prompt("Enter amount in EGP:"));
  let usd = (egp / 47.22).toFixed(2);
  let eur = (egp / 54.35).toFixed(2);
  let gbp = (egp / 61.95).toFixed(2);
  console.log(
    egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP",
  );
}

// 3. Even or Odd Checker
function q3() {
  let num = Number(prompt("Enter a number:"));
  if (num % 2 === 0) {
    console.log(num + " is an even number");
  } else {
    console.log(num + " is an odd number");
  }
}

// 4. Time of Day Greeting
function q4() {
  let hour = 14; // change between 0 and 23
  if (hour >= 0 && hour <= 11) {
    console.log("Good morning!");
  } else if (hour >= 12 && hour <= 17) {
    console.log("Good afternoon!");
  } else if (hour >= 18 && hour <= 23) {
    console.log("Good evening!");
  } else {
    console.log("Invalid hour");
  }
}

// 5. Average Score Calculator
function q5() {
  let score1 = Number(prompt("Enter score 1:"));
  let score2 = Number(prompt("Enter score 2:"));
  let score3 = Number(prompt("Enter score 3:"));
  let average = (score1 + score2 + score3) / 3;
  let status = "Fail";
  if (average >= 50) {
    status = "Pass";
  }
  console.log("Average: " + average.toFixed(2) + ", Status: " + status);
}

// 6. Simple Calculator
function q6() {
  let num1 = Number(prompt("Enter first number:"));
  let num2 = Number(prompt("Enter second number:"));
  let operator = prompt("Enter operator (+, -, *, /):");
  let result;
  switch (operator) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      result = num1 / num2;
      break;
    default:
      console.log("Invalid operator");
      return;
  }
  console.log(num1 + " " + operator + " " + num2 + " = " + result);
}

// 7. Multiplication Table
function q7() {
  let num = Number(prompt("Enter a number:"));
  for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + num * i);
  }
}

// 8. Even Numbers Printer
function q8() {
  let output = "";
  for (let i = 2; i <= 10; i += 2) {
    output += i;
  }
  console.log(output); // 246810
}

// 9. Factorial Calculator
function q9() {
  let factorial = 1;
  for (let i = 5; i >= 1; i--) {
    factorial *= i;
  }
  console.log(factorial); // 120
}

// 10. Smallest Integer Finder
function q10() {
  let n = 1;
  while (n * n <= 50) {
    n++;
  }
  console.log(n); // 8
}

// 11. Value Swapper (without a third variable)
function q11() {
  let num1 = Number(prompt("Enter first number:"));
  let num2 = Number(prompt("Enter second number:"));
  num1 = num1 + num2;
  num2 = num1 - num2;
  num1 = num1 - num2;
  console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
}

// 12. Movie Access Checker
function q12() {
  let age = Number(prompt("Enter your age:"));
  let hasTicket =
    prompt("Do you have a ticket? (yes/no)").toLowerCase() === "yes";
  let access = age >= 18 || hasTicket;
  console.log("Access granted: " + access);
}

// 13. Largest Number Finder (nested if)
function q13() {
  let a = Number(prompt("Enter first number:"));
  let b = Number(prompt("Enter second number:"));
  let c = Number(prompt("Enter third number:"));
  let largest;
  if (a >= b) {
    if (a >= c) {
      largest = a;
    } else {
      largest = c;
    }
  } else {
    if (b >= c) {
      largest = b;
    } else {
      largest = c;
    }
  }
  console.log("Largest number is: " + largest);
}

// 14. Salary Calculator
function q14() {
  let hours = Number(prompt("Enter hours worked:"));
  let rate = Number(prompt("Enter hourly rate:"));
  let regular, overtime;
  if (hours > 40) {
    regular = 40 * rate;
    overtime = (hours - 40) * rate * 1.5;
  } else {
    regular = hours * rate;
    overtime = 0;
  }
  let total = regular + overtime;
  console.log(
    "Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total,
  );
}

// 15. BMI Calculator
function q15() {
  let weight = Number(prompt("Enter weight (kg):"));
  let height = Number(prompt("Enter height (m):"));
  let bmi = weight / (height * height);
  let category;
  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal weight";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }
  console.log("BMI: " + bmi.toFixed(2) + " - " + category);
}

// 16. Shopping Cart Total
function q16() {
  let amount = Number(prompt("Enter purchase amount:"));
  let tax = amount * 0.1;
  let discount = 0;
  if (amount > 100) {
    discount = amount * 0.05;
  }
  let final = amount + tax - discount;
  console.log(
    "Subtotal: $" +
      amount +
      ", Tax: $" +
      tax +
      ", Discount: $" +
      discount +
      ", Final: $" +
      final,
  );
}

// 17. ATM Simulator
function q17() {
  let operation = Number(
    prompt("Choose operation (1:Balance, 2:Withdraw, 3:Deposit):"),
  );
  let currentBalance = Number(prompt("Enter current balance:"));
  let amount;
  switch (operation) {
    case 1:
      console.log("Your balance is: $" + currentBalance);
      break;
    case 2:
      amount = Number(prompt("Enter amount to withdraw:"));
      if (amount > currentBalance) {
        console.log("Insufficient balance");
      } else {
        currentBalance -= amount;
        console.log(
          "Withdrew $" + amount + ". New balance: $" + currentBalance,
        );
      }
      break;
    case 3:
      amount = Number(prompt("Enter amount to deposit:"));
      currentBalance += amount;
      console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
      break;
    default:
      console.log("Invalid operation");
  }
}

// 18. FizzBuzz
function q18() {
  for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}

// 19. Star Pattern Printer (left triangle)
function q19() {
  let rows = Number(prompt("Enter number of rows:"));
  for (let i = 1; i <= rows; i++) {
    let line = "";
    for (let j = 1; j <= i; j++) {
      line += "*";
    }
    console.log(line);
  }
}

// 20. Sum of Digits
function q20() {
  let num = prompt("Enter a number:");
  let sum = 0;
  for (let i = 0; i < num.length; i++) {
    sum += Number(num[i]);
  }
  console.log("Sum of digits: " + sum);
}
