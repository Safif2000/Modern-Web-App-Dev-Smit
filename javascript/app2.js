//chapter 21-25 String methods

//question 1

// var firstName = prompt("Enter your first name");
// var lastName = prompt("Enter your last name");
// var fullName = firstName + " " + lastName;
// alert("Hello " + fullName);

//question2

// var userInput = prompt("Enter your favorite mobile phone model:");
// var userLength = userInput.length;
// alert("Your favorite phone model is: " + userInput + "\nLength of the string is: " + userLength);

//question3

// var word = "Pakistani";
// var index = word.indexOf("n");
// alert("String: " + word + "\nIndex of 'n': " + index);

//question4

// var word = "Hello World";
// var lastIndex = word.lastIndexOf("l");
// alert("String: " + word + "\nLast index of 'l': " + lastIndex);

//question5

// var word = "Pakistani";
// var charAtIndex = word.charAt(3);
// alert("String: " + word + "\nCharacter at index 3: " + charAtIndex);

//question6

// var firstName = prompt("Enter your first name");
// var lastName = prompt("Enter your last name");
// var fullName = firstName.concat(" ", lastName);
// alert("Hello " + fullName);

//question7

// var city = "Hyderabad";
// var replacedCity = city.replace("Hyder", "Islam");
// alert("City: " + city + "\nAfter replacement: " + replacedCity);

//question8

// var message = "Ali and Sami are best friends. They play cricket and football together.";
// var replacedMessage = message.replace(/and/g, "&");
// alert("Original message: " + message + "\nAfter replacement: " + replacedMessage);

//question9

// var stringNumber = "472";
// var number = Number(stringNumber);
// alert("Value: " + stringNumber + "\nType: " + typeof stringNumber + "\n\nValue: " + number + "\nType: " + typeof number);

//question10

// var userInput = prompt("Enter a string:");
// var upperCaseInput = userInput.toUpperCase();
// alert("User input: " + userInput + "\nUpper case: " + upperCaseInput);

//question11

// var userInput = prompt("Enter a string:");
// var titleCaseInput = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();
// alert("User input: " + userInput + "\nTitle case: " + titleCaseInput);

//question12

// var num = 35.36;
// var numString = num.toString().replace(".", "");
// alert("Number: " + num + "\nResult: " + numString);

//question13

// var username = prompt("Enter a username:");
// var isValid = true;
// for (var i = 0; i < username.length; i++) {
//     var charCode = username.charCodeAt(i);
//     if (charCode === 33 || charCode === 44 || charCode === 46 || charCode === 64) {
//         isValid = false;
//         break;
//     }
// }
// alert("Username is valid: " + isValid);

//question14

// var A = ["cake", "apple pie", "cookie", "chips", "patties"];
// var userInput = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();
// var isAvailable = false;

// for (var i = 0; i < A.length; i++) {
//     if (A[i] === userInput) {
//         isAvailable = true;
//         break;
//     }
// }
// alert("Item is available: " + isAvailable);
//question15

// var password = prompt("Enter a password:");
// var isValid = true;
// if (password.length < 6) {
//     isValid = false;
// } else if (!/^[a-zA-Z]/.test(password)) {
//     isValid = false;
// } else if (!/[0-9]/.test(password)) {
//     isValid = false;
// } else if (/[^a-zA-Z0-9]/.test(password)) {
//     isValid = false;
// }
// alert("Password is valid: " + isValid);

//question16

// var university = "University of Karachi";
// var universityArray = university.split("");
// for (var i = 0; i < universityArray.length; i++) {
//     document.write(universityArray[i] + "<br>");
// }

//question17

// var userInput = prompt("Enter a string:");
// var lastChar = userInput.charAt(userInput.length - 1);
// alert("User input: " + userInput + "\nLast character: " + lastChar);

//question18

// var text = "The quick brown fox jumps over the lazy dog";
// var count = (text.match(/the/gi) || []).length;
// alert("Text: " + text + "\nThere are " + count + " occurrences of the word 'the'.");

//chapter 26-30 Number methods

//q1

// var num = parseFloat(prompt("Enter a positive floating point number:"));

// var roundNum = Math.round(num);

// var floorNum = Math.floor(num);

// var ceilNum = Math.ceil(num);

// alert("Number: " + num + "\nRound off value: " + roundNum + "\nFloor value: " + floorNum + "\nCeil value: " + ceilNum);

// q2

// var num = parseFloat(prompt("Enter a negative floating point number:"));

// var roundNum = Math.round(num);
// var floorNum = Math.floor(num);
// var ceilNum = Math.ceil(num);
// alert("Number: " + num + "\nRound off value: " + roundNum + "\nFloor value: " + floorNum + "\nCeil value: " + ceilNum);

// q3

// var num = parseFloat(prompt("Enter a number:"));
// var absValue = Math.abs(num);
// alert("The absolute value of " + num + " is " + absValue);

// q4

// var randomDice = Math.floor(Math.random() * 6) + 1;
// alert("Random dice value: " + randomDice);

// q5

// var randomCoin = Math.floor(Math.random() * 2) + 1;
// var coinSide = (randomCoin === 1) ? "Heads" : "Tails";
// alert("Random coin value: " + coinSide);

// q6

// var randomNum = Math.floor(Math.random() * 100) + 1;
// alert("Random number between 1 and 100: " + randomNum);

// q7

// var userWeight = prompt("Enter your weight in kilograms:");
// var weight = parseFloat(userWeight);
// if (!isNaN(weight)) {
//     alert("The weight of user is " + weight + " kilograms");
// } else {
//     alert("Invalid weight input.");
// }

// q8

// var secretNumber = Math.floor(Math.random() * 10) + 1;
// var userGuess = parseInt(prompt("Guess the secret number between 1 and 10:"));
// if (userGuess === secretNumber) {
//     alert("Congratulations! You guessed the secret number: " + secretNumber);
// } else {
//     alert("Sorry, the secret number was: " + secretNumber);
// }

//chapter 26-30 Number methods ends here



//chapter 31-34 Date methods

//q1

// var currentDate = new Date();

// alert("Current date and time: " + currentDate);

//q2

// var currentDate = new Date();

// var currentMonth = currentDate.getMonth();

// var monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

//  alert("Current month: " + monthNames[currentMonth]);

//q3

// var currentDate = new Date();

// var currentDay = currentDate.getDay();

// var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// alert("Today is: " + dayNames[currentDay]);

//q4

// var currentDate = new Date();

// var currentDay = currentDate.getDay();

// if (currentDay === 0 || currentDay === 6) {
//     alert("It's a fun day!");
// } else {
//     alert("It's a working day.");
// }

//q5

// var currentDate = new Date();
//  var currentDay = currentDate.getDate();

// if (currentDay < 16) {
//     alert("First fifteen days of the month.");
// } else {
//     alert("Last days of the month.");
// }

//q6

// var currentDate = new Date();

// var currentTime = currentDate.getTime();

// var currentMinutes = Math.floor(currentTime / (1000 * 60));

// var currentHours = Math.floor(currentTime / (1000 * 60 * 60));

// alert("Current date: " + currentDate + "\nElapsed milliseconds since January 1, 1970: " + currentTime + "\nElapsed minutes since January 1, 1970: " + currentMinutes + "\nElapsed hours since January 1, 1970: " + currentHours);

//q7

// var currentDate = new Date();

// var currentHour = currentDate.getHours();

// if (currentHour < 12) {
//     alert("It's AM");
// } else {
//     alert("It's PM");
// }

//q8

// var laterDate = new Date("December 31, 2020");

// alert("Later date: " + laterDate);

//q9

// var ramadanStartDate = new Date("April 24, 2020");

// var currentDate = new Date();

// var timeDifference = currentDate.getTime() - ramadanStartDate.getTime();

// var daysDifference = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

// alert(daysDifference + " days have passed since 1st Ramadan, 2020");

//q10

// var referenceDate = new Date("January 1, 2015");

// var currentDate = new Date();

// var timeDifference = currentDate.getTime() - referenceDate.getTime();

// var secondsDifference = Math.floor(timeDifference / 1000);

// alert("On reference date " + referenceDate + ", " + secondsDifference + " seconds had passed since beginning of 2015");

//q11

// var currentDate = new Date();

// var oneHourAgo = new Date(currentDate.getTime() - (1000 * 60 * 60));

// alert("Current date: " + currentDate + "\n1 hour ago, it was: " + oneHourAgo);

//q12

// var currentDate = new Date();

// var hundredYearsAgo = new Date(currentDate.getFullYear() - 100, currentDate.getMonth(), currentDate.getDate());

// alert("Current date: " + currentDate + "\n100 years back, it was: " + hundredYearsAgo);

//q13

// var userAge = parseInt(prompt("Enter your age:"));

//  var currentDate = new Date();

//  var birthYear = currentDate.getFullYear() - userAge;

//  alert("Your age is: " + userAge + "\nYour birth year is: " + birthYear);

//q14

// var customerName = "John Doe";

//  var currentMonth = new Date().getMonth();

// var monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// var numberOfUnits = 410;

// var chargesPerUnit = 16;

// var netAmountPayable = numberOfUnits * chargesPerUnit;

// var latePaymentSurcharge = 350;

// var grossAmountPayable = netAmountPayable + latePaymentSurcharge;

// console.log("<h1>K-Electric Bill</h1>");

// console.log("<p>Customer Name: <strong>" + customerName + "</strong></p>");

// console.log("<p>Month: <strong>" + monthNames[currentMonth] + "</strong></p>");

// console.log("<p>Number of units: <strong>" + numberOfUnits + "</strong></p>");

// console.log("<p>Charges per unit: <strong>" + chargesPerUnit + "</strong></p>");

// console.log("<p>Net Amount Payable (within Due Date): <strong>" + netAmountPayable.toFixed(2) + "</strong></p>");

// console.log("<p>Late Payment Surcharge: <strong>" + latePaymentSurcharge.toFixed(2) + "</strong></p>");

// console.log("<p>Gross Amount Payable (after Due Date): <strong>" + grossAmountPayable.toFixed(2) + "</strong></p>");



//chapter 31-34 Date methods ends here
