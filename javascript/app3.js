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


// chapter 43-48 Events

//q1

// function showAlert() {
//     alert("Thank you for clicking the button!");
// }

//q2,3,4,5 is on index.html file



// chapter 49-52 Events -->

// q1

// function showData() {
//             var name = fullName.value;
//             var mail = email.value;
//             var pass = password.value;

//             output.value = "Name: " + name + "\nEmail: " + mail + "\nPassword: " + pass;

//             return false;
//         }



// q2
// function readMore() {
//     moreText.hidden = false;
//     readBtn.hidden = true;
// }

