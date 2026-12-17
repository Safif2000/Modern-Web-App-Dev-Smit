//--------------------------chapter 21-25 String methods----------------------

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




//--------------------------chapter 26-30 Number methods----------------------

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

//--------------------------chapter 26-30 Number methods ends here----------------------

//--------------------------chapter 31-34 Date methods----------------------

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

//--------------------------chapter 31-34 Date methods ends here----------------------

// chapter 35-38 Functions

//q1

// function displayCurrentDateTime() {
//     var currentDate = new Date();
//     alert("Current date and time: " + currentDate);
//   }
// displayCurrentDateTime();

//q2

// function greetUser(firstName, lastName) {
//     var fullName = firstName + " " + lastName;
//     alert("Hello " + fullName);
// }
// var firstName = prompt("Enter your first name:");
// var lastName = prompt("Enter your last name:");
// greetUser(firstName, lastName);

//q3

// function addNumbers(num1, num2) {
//     return num1 + num2;
// }
// var number1 = parseFloat(prompt("Enter the first number:"));
// var number2 = parseFloat(prompt("Enter the second number:"));
// var sum = addNumbers(number1, number2);
// alert("The sum of " + number1 + " and " + number2 + " is: " + sum);

//q4

// function calculator(num1, num2, operator) {

//     if (operator === "+") {

//         return num1 + num2;
//     } else if (operator === "-") {
//         return num1 - num2;
//     } else if (operator === "*") {
//         return num1 * num2;
//     } else if (operator === "/") {
//         return num1 / num2;
//     } else {
//         return "Invalid Operator";
//     }
// }

// let number1 = +prompt("Pehla number likhein:");
// let number2 = +prompt("Doosra number likhein:");
// let sign = prompt("Operator likhein (+, -, *, /):");

//  let result = calculator(number1, number2, sign);

//  console.log("Result: " + result);

//q5

// function squareNumber(num) {
//     return num * num;
// }

// var number = parseFloat(prompt("Enter a number:"));
// var squared = squareNumber(number);
// alert("The square of " + number + " is: " + squared);

//q6

// function factorial(num) {

//     if (num === 0 || num === 1) {
//         return 1;
//     } else {
//         return num * factorial(num - 1);
//     }
// }

// var number = parseInt(prompt("Enter a number:"));
// var result = factorial(number);
// alert("The factorial of " + number + " is: " + result);

//q7

// function displayCounting(start, end) {
//     for (var i = start; i <= end; i++) {
//         document.write(i + "<br>");
//     }
// }

// var startNumber = parseInt(prompt("Enter the starting number:"));
// var endNumber = parseInt(prompt("Enter the ending number:"));
// displayCounting(startNumber, endNumber);

//q8

// function calculateHypotenuse(base, perpendicular) {
//     function calculateSquare(num) {
//         return num * num;
//     }
//     var hypotenuse = Math.sqrt(calculateSquare(base) + calculateSquare(perpendicular));
//     return hypotenuse;
// }

// var base = parseFloat(prompt("Enter the base of the triangle:"));

// var perpendicular = parseFloat(prompt("Enter the perpendicular of the triangle:"));

// var hypotenuse = calculateHypotenuse(base, perpendicular);

// alert("The hypotenuse of the triangle is: " + hypotenuse);

//q9

// function calculateArea(width, height) {
//     return width * height;
// }

// var width = parseFloat(prompt("Enter the width of the rectangle:"));

// var height = parseFloat(prompt("Enter the height of the rectangle:"));

// var area = calculateArea(width, height);

// alert("The area of the rectangle is: " + area);

//q10

// function isPalindrome(str) {
//     var reversedStr = str.split("").reverse().join("");
//     return str === reversedStr;
// }

// var userInput = prompt("Enter a string:");
// var result = isPalindrome(userInput);

// if (result) {
//     alert(userInput + " is a palindrome.");
// } else {
//     alert(userInput + " is not a palindrome.");
// }

//q11

// function capitalizeWords(str) {
//     var words = str.split(" ");
//     for (var i = 0; i < words.length; i++) {
//         words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1).toLowerCase();
//     }
//     return words.join(" ");
// }

// var userInput = prompt("Enter a string:");
// var capitalizedString = capitalizeWords(userInput);
// alert("Capitalized string: " + capitalizedString);

//q12

// function findLongestWord(str) {

//     var words = str.split(" ");
//     var longestWord = "";
//     for (var i = 0; i < words.length; i++) {

//         if (words[i].length > longestWord.length) {
//             longestWord = words[i];
//         }
//     }
//     return longestWord;
// }

//  var userInput = prompt("Enter a string:");
//  var longestWord = findLongestWord(userInput);
//  alert("The longest word in the string is: " + longestWord);

//q13

// function countOccurrences(str, letter) {

// var count = 0;
// for (var i = 0; i < str.length; i++) {
//     if (str.charAt(i).toLowerCase() === letter.toLowerCase()) {

//         count++;
//     }
// }
// return count;

// var userInput = prompt("Enter a string:");
// var letterToCount = prompt("Enter a letter to count its occurrences:");
// var occurrences = countOccurrences(userInput, letterToCount);
// alert("The letter '" + letterToCount + "' occurs " + occurrences + " times in the string.");

//q14

// function calcCircumference(radius) {
//     return 2 * Math.PI * radius;
// }

// function calcArea(radius) {
//     return Math.PI * radius * radius;
// }

// var radius = parseFloat(prompt("Enter the radius of the circle:"));

//  var circumference = calcCircumference(radius);

//  var area = calcArea(radius);

// alert("The circumference of the circle is: " + circumference.toFixed(2) + "\nThe area of the circle is: " + area.toFixed(2));

//chapter 35-38 Functions ends here


// chapter 38-42 Functions, Switch, While, Do While

//q1

// function power(a, b) {
//     return Math.pow(a, b);
// }
// var base = parseFloat(prompt("Enter the base:"));
// var exponent = parseFloat(prompt("Enter the exponent:"));
// var result = power(base, exponent);
// alert(base + " raised to the power of " + exponent + " is: " + result);  


//q2

// function isLeapYear(year) {
//     if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
//         return true;

//     } else {
//         return false;
//     }
// }

// var year = parseInt(prompt("Enter a year:"));
// var result = isLeapYear(year);

// if (result) {
//     alert(year + " is a leap year.");
// }

// else {
//     alert(year + " is not a leap year.");
// }    

//q3

// function calculateArea(a, b, c) {
//     var s = (a + b + c) / 2;
//     var area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
//     return area;
// }

// var side1 = parseFloat(prompt("Enter the length of side 1:"));
// var side2 = parseFloat(prompt("Enter the length of side 2:"));
// var side3 = parseFloat(prompt("Enter the length of side 3:"));

// var area = calculateArea(side1, side2, side3);

// alert("The area of the triangle is: " + area.toFixed(2));


//q4

// function calculateAverage(marks) {
//     var total = 0;
//     for (var i = 0; i < marks.length; i++) {
//         total += marks[i];
//     }
//     return total / marks.length;
// }


// function calculatePercentage(marks, totalMarks) {
//     var totalObtained = 0;
//     for (var i = 0; i < marks.length; i++) {
//         totalObtained += marks[i];
//     }
//     return (totalObtained / totalMarks) * 100;
// }

// var marks = [];

// for (var i = 0; i < 3; i++) {
//     var mark = parseFloat(prompt("Enter marks for subject " + (i + 1) + ":"));
//     marks.push(mark);
// }


// var totalMarks = 300;

// var average = calculateAverage(marks);

// var percentage = calculatePercentage(marks, totalMarks);

// alert("Average marks: " + average.toFixed(2) + "\nPercentage: " + percentage.toFixed(2) + "%");

//q5

// function customIndexOf(str, char) {
//     for (var i = 0; i < str.length; i++) {
//         if (str.charAt(i) === char) {
//             return i;

//         }
//     }
//     return -1;
// }

// var userInput = prompt("Enter a string:");
// var charToFind = prompt("Enter a character to find its index:");

// var index = customIndexOf(userInput, charToFind);

// if (index !== -1) {
//     alert("The index of '" + charToFind + "' in the string is: " + index);
// } else {
//     alert("The character '" + charToFind + "' is not found in the string.");
// }

//q6

// function removeVowels(str) {
//     return str.replace(/[aeiouAEIOU]/g, '');
// }

// var userInput = prompt("Enter a string:");
// var result = removeVowels(userInput);
// alert("String after removing vowels: " + result);

//q7

// function countVowelPairs(str) {

//     var count = 0;
//     var vowels = "aeiouAEIOU";
//     for (var i = 0; i < str.length - 1; i++) {
//         if (vowels.indexOf(str.charAt(i)) !== -1 && vowels.indexOf(str.charAt(i + 1)) !== -1) {
//             count++;

//         }
//     }
//     return count;
// }


// var userInput = prompt("Enter a string:");
// var vowelPairCount = countVowelPairs(userInput);
// alert("The number of occurrences of two consecutive vowels in the string is: " + vowelPairCount);

//q8

// function convertDistance(km) {
//     var meters = km * 1000;
//     var feet = km * 3280.84;
//     var inches = km * 39370.1;
//     var centimeters = km * 100000;

//     return {
//         meters: meters,
//         feet: feet,
//         inches: inches,
//         centimeters: centimeters
//     };
// }


// var distanceInKm = parseFloat(prompt("Enter distance in kilometers:"));

//var convertedDistances = convertDistance(distanceInKm);

// alert("Distance in meters: " + convertedDistances.meters + " m\n" +
//       "Distance in feet: " + convertedDistances.feet + " ft\n" +
//       "Distance in inches: " + convertedDistances.inches + " in\n" +
//       "Distance in centimeters: " + convertedDistances.centimeters + " cm");

//q9

// function calculateOvertimePay(hoursWorked) {
//     var overtimeRate = 12.00;
//     var overtimeHours = hoursWorked - 40;
//     if (overtimeHours > 0) {

//         return overtimeHours * overtimeRate;
//     } else {
//         return 0;
//     }
// }

// var hoursWorked = parseFloat(prompt("Enter the number of hours worked:"));


// var overtimePay = calculateOvertimePay(hoursWorked);

// alert("The overtime pay is: $" + overtimePay.toFixed(2));


//q10

// function currencyDenominations(amount) {
//     var hundreds = Math.floor(amount / 100);
//     var fifties = Math.floor((amount % 100) / 50);
//     var tens = Math.floor((amount % 50) / 10);

//     return {
//         hundreds: hundreds,
//         fifties: fifties,
//         tens: tens
//     };
// }


// var amount = parseInt(prompt("Enter the amount to withdraw:"));

// var denominations = currencyDenominations(amount);

// alert("You will have " + denominations.hundreds + " hundred notes, " +
//       denominations.fifties + " fifty notes, and " + denominations.tens + " ten notes.");

//chapter 38-42 Functions, Switch, While, Do While ends here