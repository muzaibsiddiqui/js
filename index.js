// // Assignment 1
// // <!-- 1. Greet your website visitor -->
// alert("Welcome to our website!");
// //   <!-- 2. Display following message -->
// alert("Error! Please enter a valid password.");
// //   <!-- 3. Message with line break -->
// alert("Welcome to JS Land...\nHappy Coding!");
// // <!-- 4. Display messages in sequence -->
// alert("Welcome to JS Land...");
// alert("Happy Coding!");
// // <!-- 5. Generate message through browser’s console -->
// console.log("Hello... I can run JS through my web browser's console");
// //   <!-- 7(c) Script inside your page’s HTML -->
// document.write("<p>This paragraph is written from a script inside the BODY section.</p>");
// //   <!-- 7(d) Script after your page’s HTML -->
// alert("This alert appears after the page content.");

// // Assignment 2
// // 1. Declare a variable called username
// var username;
// // 2. Declare a variable called myName & assign your full name
// var myName = "Jhone Doe";
// // 3. Message variable
// var message;
// message = "Hello World";
// alert(message);
// // 4. Student’s bio data in JS variables and show data in alerts
// var studentName = "Jhone Doe";
// var studentAge = "15 years old";
// var studentCourse = "Certified Mobile Application Development";
// alert(studentName);
// alert(studentAge);
// alert(studentCourse);
// // 5. Display the following alert using one JS variable
// var pizza = "PIZZA\nPIZZ\nPIZ\nPI\nP";
// alert(pizza);
// // 6. Email variable
// var email = "example@example.com";
// alert("My email address is " + email);
// // 7. Book variable
// var book = "A smarter way to learn JavaScript";
// alert("I am trying to learn from the Book " + book);
// // 8. Write content in browser
// document.write("Yah! I can write HTML content through JavaScript");
// // 9. Store string and show in alert and browser
// var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
// alert(design);
// document.write("<br>" + design);

// // Assignment 3
// // Task 1: Show your age using an alert
// var age = 15;
// alert("I am " + age + " years old");
// // Task 2: Show how many times the visitor has visited the site
// var numberOfVisits = 14;
// alert("You have visited this site " + numberOfVisits + " times");
// // Task 3: Show birth year and its data type
// var birthYear = 1990;
// document.write("My birth year is " + birthYear + "<br>");
// document.write("Data type of my declared variable is " + typeof birthYear + "<br><br>");
// // Task 4: Online clothing store visitor order details
// var visitorName = "John Doe";
// var product = "T-shirt(s)";
// var quantityOrdered = 5;
// document.write("<b>" + visitorName + "</b> ordered <b>" + quantityOrdered + " " + product + "</b> on XYZ Clothing store.");

// // Assignment 4
// // Task 1: Declare 3 variables in one statement
//     var firstName = "Ali", lastName = "Khan", age = 20;
//     // Task 2: Declare 5 legal & 5 illegal variable names
//     // ✅ Legal variable names
//     var studentName;
//     var _userID;
//     var $price;
//     var myVar123;
//     var totalAmount;
//     // ❌ Illegal variable names (commented out to avoid errors)
//     // var 1name;
//     // var my-name;
//     // var var;
//     // var full name;
//     // var @value;
//     // Task 3: Display rules in browser
//     document.write("<h2>Rules for naming JS variables</h2>");
//     document.write("Variable names can only contain letters, numbers, $ and _. For example: <b>$my_1stVariable</b><br>");
//     document.write("Variable names must begin with a letter, $ or _. For example: <b>$name</b>, <b>_name</b> or <b>name</b><br>");
//     document.write("Variable names are case sensitive<br>");
//     document.write("Variable names should not be JS keywords");

// // Assignment 5
// // 1. Add two numbers and show result
//     var num1 = 3;
//     var num2 = 5;
//     var sum = num1 + num2;
//     document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br>");
//     // 2. Subtraction, Multiplication, Division, Modulus
//     var sub = num2 - num1;
//     var mul = num1 * num2;
//     var div = num2 / num1;
//     var mod = num2 % num1;
//     document.write("Subtraction: " + sub + "<br>");
//     document.write("Multiplication: " + mul + "<br>");
//     document.write("Division: " + div + "<br>");
//     document.write("Modulus: " + mod + "<br><br>");
//     // 3. Math Expressions Step by Step
//     var myVar;
//     document.write("Value after variable declaration is: " + myVar + "<br>");
//     myVar = 5;
//     document.write("Initial value: " + myVar + "<br>");
//     myVar++;
//     document.write("Value after increment is: " + myVar + "<br>");
//     myVar += 7;
//     document.write("Value after addition is: " + myVar + "<br>");
//     myVar--;
//     document.write("Value after decrement is: " + myVar + "<br>");
//     var remainder = myVar % 3;
//     document.write("The remainder is: " + remainder + "<br><br>");
//     // 4. Movie ticket cost
//     var ticketPrice = 700;
//     var totalCost = ticketPrice * 5;
//     document.write("Total cost to buy 5 tickets to a movie is " + totalCost + "PKR<br><br>");
//     // 5. Multiplication table
//     var tableNum = 6;
//     document.write("Table of " + tableNum + "<br>");
//     for(var i = 1; i <= 10; i++) {
//         document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
//     }
//     document.write("<br>");
//     // 6. Temperature Converter
//     var celsius = 30;
//     var fahrenheit = (celsius * 9/5) + 32;
//     document.write(celsius + "°C is " + fahrenheit + "°F<br>");
//     var fTemp = 72;
//     var cTemp = (fTemp - 32) * 5/9;
//     document.write(fTemp + "°F is " + cTemp + "°C<br><br>");
//     // 7. Shopping Cart
//     var price1 = 600;
//     var qty1 = 4;
//     var price2 = 180;
//     var qty2 = 9;
//     var shipping = 200;
//     var total = (price1 * qty1) + (price2 * qty2) + shipping;
//     document.write("<h3>Shopping Cart</h3>");
//     document.write("Price of item 1 is " + price1 + "<br>");
//     document.write("Quantity of item 1 is " + qty1 + "<br>");
//     document.write("Price of item 2 is " + price2 + "<br>");
//     document.write("Quantity of item 2 is " + qty2 + "<br>");
//     document.write("Shipping Charges " + shipping + "<br>");
//     document.write("Total price of your order is " + total + "<br><br>");
//     // 8. Marks and Percentage
//     var totalMarks = 1100;
//     var marksObtained = 844;
//     var percentage = (marksObtained / totalMarks) * 100;
//     percentage = percentage.toFixed(2);
//     document.write("<h3>Marks Sheet</h3>");
//     document.write("Total marks: " + totalMarks + "<br>");
//     document.write("Marks obtained: " + marksObtained + "<br>");
//     document.write("Percentage: " + percentage + "%<br><br>");
//     // 9. Currency in PKR
//     var dollars = 10;
//     var riyals = 25;
//     var totalPKR = (dollars * 104.80) + (riyals * 28);
//     document.write("<h3>Currency in PKR</h3>");
//     document.write("Total Currency in PKR: " + totalPKR + "<br><br>");
//     // 10. Math sequence
//     var num = 7;
//     num = (((num + 5) * 10) / 2);
//      document.write("<h3>Math Squence</h3>");
//     document.write("Result after math operations is: " + num + "<br><br>");
//     // 11. Age Calculator
//     var currentYear = 2025;
//     var birthYear = 1996;
//     var age1 = currentYear - birthYear;
//     var age2 = age1 - 1;
//     document.write("<h3>Age Calculator</h3>");
//     document.write("Current Year: " + currentYear + "<br>");
//     document.write("Birth Year: " + birthYear + "<br>");
//     document.write("Your age is: " + age2 + " or " + age1 + "<br><br>");
//     // 12. Geometrizer
//     var radius = 23;
//     var circumference = 2 * 3.142 * radius;
//     var area = 3.142 * radius * radius;
//     document.write("<h3>The Geometrizer</h3>");
//     document.write("Radius of a circle: " + radius + "<br>");
//     document.write("The circumference is: " + circumference + "<br>");
//     document.write("The area is: " + area + "<br><br>");
//     // 13. Lifetime Supply Calculator
//     var favSnack = "Icecream";
//     var currAge = 18;
//     var maxAge = 65;
//     var snacksPerDay = 2;
//     var totalSnacks = (maxAge - currAge) * 365 * snacksPerDay;
//     document.write("<h3>The Lifetime Supply Calculator</h3>");
//     document.write("Favourite Snack: " + favSnack + "<br>");
//     document.write("Current age: " + currAge + "<br>");
//     document.write("Estimated Maximum Age: " + maxAge + "<br>");
//     document.write("Amount of snacks per day: " + snacksPerDay + "<br>");
//     document.write("You will need " + totalSnacks + " " + favSnack + " to last you until the ripe old age of " + maxAge + "<br>");

// // Assignment 6-9
// // 1. Take a number in a variable and show arithmetic operations step by step
// let a = 15;
// document.write("Result:<br>");
// document.write("The value of a is: " + a + "<br><br>");

// document.write("The value of ++a is: " + ++a + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of a++ is: " + a++ + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of --a is: " + --a + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of a-- is: " + a-- + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");
// // 2. Output of expression with variables
// let a2 = 2, b2 = 1;
// let result = --a2 - --b2 + ++b2 + b2--;
// document.write("a is: " + a2 + "<br>");
// document.write("b is: " + b2 + "<br>");
// document.write("result is: " + result + "<br><br>");
// // 3. Greet the user
// let userName = prompt("What is your name?");
// alert("Hello, " + userName + "! Welcome to JavaScript!");
// // 5. Multiplication table
// let tableNumber = prompt("Enter a number for multiplication table:", 5);
// tableNumber = tableNumber ? parseInt(tableNumber) : 5;
// document.write("<h3>Multiplication Table of " + tableNumber + "</h3>");
// for(let i = 1; i <= 10; i++) {
//     document.write(tableNumber + " × " + i + " = " + (tableNumber * i) + "<br>");
// }
// // 6. Marks sheet
// var subject1 = prompt("Enter name of first subject:");
// var subject2 = prompt("Enter name of second subject:");
// var subject3 = prompt("Enter name of third subject:");
// var totalMarks = 100;
// var obtained1 = parseInt(prompt("Enter obtained marks for " + subject1 + ":"));
// var obtained2 = parseInt(prompt("Enter obtained marks for " + subject2 + ":"));
// var obtained3 = parseInt(prompt("Enter obtained marks for " + subject3 + ":"));
// var totalObtained = obtained1 + obtained2 + obtained3;
// var percentage1 = (obtained1 / totalMarks) * 100;
// var percentage2 = (obtained2 / totalMarks) * 100;
// var percentage3 = (obtained3 / totalMarks) * 100;
// var overallPercentage = (totalObtained / (totalMarks * 3)) * 100;
// document.write("<h3>Subject Total Marks Obtained Marks Percentage</h3>");
// document.write(subject1 + " &nbsp;&nbsp;&nbsp;&nbsp;" + totalMarks + " &nbsp;&nbsp;&nbsp;&nbsp;" + obtained1 + " &nbsp;&nbsp;&nbsp;&nbsp;" + percentage1.toFixed(2) + "%<br>");
// document.write(subject2 + " &nbsp;&nbsp;&nbsp;&nbsp;" + totalMarks + " &nbsp;&nbsp;&nbsp;&nbsp;" + obtained2 + " &nbsp;&nbsp;&nbsp;&nbsp;" + percentage2.toFixed(2) + "%<br>");
// document.write(subject3 + " &nbsp;&nbsp;&nbsp;&nbsp;" + totalMarks + " &nbsp;&nbsp;&nbsp;&nbsp;" + obtained3 + " &nbsp;&nbsp;&nbsp;&nbsp;" + percentage3.toFixed(2) + "%<br>");
// document.write("Total: &nbsp;&nbsp;&nbsp;&nbsp;" + (totalMarks * 3) + " &nbsp;&nbsp;&nbsp;&nbsp;" + totalObtained + " &nbsp;&nbsp;&nbsp;&nbsp;" + overallPercentage.toFixed(2) + "%<br>");

// // Assignment 9-11
// // 1. City Input
//     var city = prompt("Enter your city name:");
//     if (city() === "karachi") {
//       alert("Welcome to city of lights");
//     }
//     // 2. Gender Input
//     var gender = prompt("Enter your gender (male/female):");
//     if (gender() === "male") {
//       alert("Good Morning Sir.");
//     } else if (gender() === "female") {
//       alert("Good Morning M'’am.");
//     }
//     // 3. Traffic Signal
//     var signal = prompt("Enter road signal color (Red/Yellow/Green):");
//     signal = signal();
//     if (signal === "red") {
//       alert("Must Stop");
//     } else if (signal === "yellow") {
//       alert("Ready to move");
//     } else if (signal === "green") {
//       alert("Move now");
//     } else {
//       alert("Invalid color");
//     }
//    // 4. Fuel Checker
//     var fuel = +prompt("Enter remaining fuel in car (in litres):");
//     if (fuel < 0.25) {
//       alert("Please refill the fuel in your car");
//     }

//     //6. Marks Sheet
//     var subject1 = +prompt("Enter marks for Subject 1:");
//     var subject2 = +prompt("Enter marks for Subject 2:");
//     var subject3 = +prompt("Enter marks for Subject 3:");
//     var totalMarks = +prompt("Enter total marks:");
//     var marksObtained = subject1 + subject2 + subject3;
//     var percentage = (marksObtained / totalMarks) * 100;
//     var grade, remarks;
//     if (percentage >= 80) {
//       grade = "A-one";
//       remarks = "Excellent";
//     } else if (percentage >= 70) {
//       grade = "A";
//       remarks = "Good";
//     } else if (percentage >= 60) {
//       grade = "B";
//       remarks = "You need to improve";
//     } else {
//       grade = "Fail";
//       remarks = "Sorry";
//     }
//     document.write("<h2>Marks Sheet</h2>");
//     document.write("Total Marks: " + totalMarks + "<br>");
//     document.write("Marks Obtained: " + marksObtained + "<br>");
//     document.write("Percentage: " + percentage.toFixed(3) + "%<br>");
//     document.write("Grade: " + grade + "<br>");
//     document.write("Remarks: " + remarks + "<br>");
//     // 7. Guess Game
//     var secretNumber = Math.floor(Math.random(5) * 10) + 1;
//     var guess = +prompt("Guess a number between 1 and 10:");
//     if (guess === secretNumber) {
//       alert("Bingo! Correct answer");
//     } else if (guess + 1 === secretNumber) {
//       alert("Close enough to the correct answer");
//     } else {
//       alert("Wrong guess. The secret number was " + secretNumber);
//     }
//     // 8. Divisible by 3
//     var num = +prompt("Enter a number to check if it’s divisible by 3:");
//     if (num % 3 === 0) {
//       alert(num + " is divisible by 3");
//     } else {
//       alert(num + " is not divisible by 3");
//     }
//     // 9. Even or Odd
//     var number = +prompt("Enter a number to check even or odd:");
//     if (number % 2 === 0) {
//       alert(number + " is Even");
//     } else {
//       alert(number + " is Odd");
//     }
//     // 10. Temperature Checker
//     var T = +prompt("Enter temperature:");
//     if (T > 40) {
//       alert("It is too hot outside.");
//     } else if (T > 30) {
//       alert("The Weather today is Normal.");
//     } else if (T > 20) {
//       alert("Today’s Weather is cool.");
//     } else if (T > 10) {
//       alert("OMG! Today’s weather is so Cool.");
//     }
//     // 11. Simple Calculator (+, -, *, /, %)
//     var firstNum = +prompt("Enter first number:");
//     var secondNum = +prompt("Enter second number:");
//     var operation = prompt("Enter operation (+, -, *, /, %):");
//     var result;

//     if (operation === "+") {
//       result = firstNum + secondNum;
//     } else if (operation === "-") {
//       result = firstNum - secondNum;
//     } else if (operation === "*") {
//       result = firstNum * secondNum;
//     } else if (operation === "/") {
//       result = firstNum / secondNum;
//     } else if (operation === "%") {
//       result = firstNum % secondNum;
//     } else {
//       result = "Invalid operation";
//     }
//     alert("Result: " + result);


// Assignment 12-13
// 1. Check character type
    var char = prompt("Enter a character (number or letter):");
    if (char.length === 1) {
      var code = char.charCodeAt(0);

      if (code >= 48 && code <= 57) {
        alert("Input is a number");
      } else if (code >= 65 && code <= 90) {
        alert("Input is an uppercase letter");
      } else if (code >= 97 && code <= 122) {
        alert("Input is a lowercase letter");
      } else {
        alert("Input is a special character");
      }
    }
    // 2. Compare two integers
    var int1 = +prompt("Enter first integer:");
    var int2 = +prompt("Enter second integer:");

    if (int1 > int2) {
      alert("The larger number is: " + int1);
    } else if (int2 > int1) {
      alert("The larger number is: " + int2);
    } else {
      alert("Both numbers are equal");
    }
    // 3. Positive, Negative or Zero
    var num = +prompt("Enter a number:");
    if (num > 0) {
      alert("The number is positive");
    } else if (num < 0) {
      alert("The number is negative");
    } else {
      alert("The number is zero");
    }
    // 4. Check vowel
    var ch = prompt("Enter a single character to check vowel:");
    ch = ch.toLowerCase();
    var isVowel = (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u');
    alert("Is it a vowel? " + isVowel);
    // 5. Password Checker
    var correctPassword = "12345#";
    var enteredPassword = prompt("Enter your password:");

    if (!enteredPassword) {
      alert("Please enter your password");
    } else if (enteredPassword === correctPassword) {
      alert("Correct! The password you entered matches the original password");
    } else {
      alert("Incorrect password");
    }
    // 6. Fixing the if/else
    var greeting;
    var hour = 13;
    if (hour < 18) {
      greeting = "Good day";
    } else {
      greeting = "Good evening";
    }
    alert(greeting);
    // 7. Time Checker (24-hour to message)
    var time = +prompt("Enter time in 24-hour format (e.g., 1900):");

    if (time >= 0 && time < 1200) {
      alert("Good Morning!");
    } else if (time >= 1200 && time < 1700) {
      alert("Good Afternoon!");
    } else if (time >= 1700 && time < 2100) {
      alert("Good Evening!");
    } else if (time >= 2100 && time <= 0) {
      alert("Good Night!");
    } else {
      alert("Invalid time entered");
    }