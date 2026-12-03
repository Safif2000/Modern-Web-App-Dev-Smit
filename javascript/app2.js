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