// <---- chapter:1 Alert assignment ------>

// q1:

// alert("hello world")

//q2:

// alert("Error! Please enter a valid password. ")

// q3:

// alert("Welcome to JS Land... \n Happy Coding!")

// q4:

//  alert("Welcome to JS Land")

//   alert("Happy Coding!")

// q5:

// alert("Hello... I can run JS through my web browser's console");

//q6:

//  alert("Welcome to my website!");

//q7: a,b,c,d mention in index.html file

//-----> chapter 1 ends here  <--------

//------> chapter 2 starts variables for strings ------>

// q1:

// var username;

//q2:

// var myName= "Syed Muhammad Afif";

//q3 a,b,c:

// var message;
// message="Hello World";
// alert(message)

// q4

// var name = "Syed Muhammad Afif";
// var age = "26 years old";
// var course = "Certified Mobile Application Development";

// alert(name);
// alert(age);
// alert(course);

//q5

// var pizza = "PIZZA\nPIZZ\nPIZ\nPI\nP";
// alert(pizza);

//q6

// var email = "example@example.com";
// alert("My email address is " + email);

//q7

// var book = "A smarter way to learn JavaScript";
// alert("I am trying to learn from the Book " + book);

//q8

// document.write("Yah! I can write HTML content through JavaScript");

//q9

// var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
// alert(design);
// document.write(design);

//------> chapter 2 ends here variables for strings <------

//------> chapter 3 starts variables for numbers ------>

// q1

// var age = "I am 26 years old";
// alert(age)

// q2

// var visits = 14;
// alert("You have visited this site " + visits + " times");

// q3

// var birthYear= 2000;
// document.write("My birthyear is ", birthYear)
// document.write("Data type of my declared var is number")

//q4

// var visitorName = "Afif";
// var productTitle = "T-shirt(s)";
// var quantity = 5;

// document.write(visitorName + " ordered " + quantity + " " + productTitle + " on XYZ Clothing store.");

//------> chapter 3 ends here variables for numbers <------

//------> chapter 4 starts here  Variable names legal and illegal <------

// q1

// var a, b, c;

// console.log(a);
// console.log(b);
// console.log(c);

// q2

// 5 legal variable name

// var name = "Afif";

// var _age = 25;

// var $total = 100;

// var userScore1 = 95;

// var x = 1, y = 2, z = 3;

//    5  illegal variable name

// var 1user = "Afif";

// var first-name = "Afif";

// var user age = 25;

// var function = 10;

// var total#count = 50;

//q3 a,b,c,d,e

// document.write("<h1>Rules for naming JS variables</h1>");
//         document.write("<p>Variable names can only contain <b>numbers</b>, <b>letters</b>, <b>$</b> and <b>_</b>. For example <b>$my_1stVariable</b></p>");
//         document.write("<p>Variables must begin with a <b>letter</b>, <b>$</b> or <b>_</b>. For example <b>$name</b>, <b>_name</b> or <b>name</b></p>");
//         document.write("<p>Variable names are case <b>sensitive</b></p>");
//         document.write("<p>Variable names should not be JS <b>keywords</b></p>");

//------> chapter 4  end here Variable names legal and illegal <------

// ---->chapter 5 math expression<----

// q1,q2

// var a=3;
// var b=5;
// var res= a+b;
// document.write("sum of " + a + " and " + b + " is " + res);

// var a=5;
// var b=3;
// var res= a-b;

// document.write( res);

// var a=5;
// var b=3;
// var res= a*b;
// document.write(res);

// var a=5;
// var b=3;
// var res= a/b;
// document.write(res);

// var a=5;
// var b=3;
// var res= a%b;
// document.write(res);

//q3 a,b,c,d,e,f,g,h,i,j,k,l

// var num;

// document.write("Value after variable declaration is " + num + "<br>");

// num = 5;

// document.write("Initial value: " + num + "<br>");

// num++;

// document.write("Value after increment is: " + num + "<br>");

// num = num + 7;

// document.write("Value after addition is: " + num + "<br>");

// num--;

// document.write("Value after decrement is: " + num + "<br>");

// var remainder = num % 3;

// document.write("The remainder is: " + remainder + "<br>");

// q4

// var movie_ticket=600;

// var total=movie_ticket*5;

// document.write("Total cost to buy 5 tickets to a movie is" + total);

// console.log(total);

// q5
// var num = 4;

//         document.write("Table of " + num + "<br>");
//         document.write(num + "x1=" + (num * 1) + "<br>");
//         document.write(num + "x2=" + (num * 2) + "<br>");
//         document.write(num + "x3=" + (num * 3) + "<br>");
//         document.write(num + "x4=" + (num * 4) + "<br>");
//         document.write(num + "x5=" + (num * 5) + "<br>");
//         document.write(num + "x6=" + (num * 6) + "<br>");
//         document.write(num + "x7=" + (num * 7) + "<br>");
//         document.write(num + "x8=" + (num * 8) + "<br>");
//         document.write(num + "x9=" + (num * 9) + "<br>");
//         document.write(num + "x10=" + (num * 10) + "<br>");

// q6  a,b,c,d

// Celsius to Fahrenheit
// var celsiusTemp = 25;
// var fahrenheitResult = (celsiusTemp * 9) / 5 + 32;
// document.write(celsiusTemp + "°C is " + fahrenheitResult + "°F<br>");

// Fahrenheit to Celsius
// var fahrenheitTemp = 77;
// var celsiusResult = ((fahrenheitTemp - 32) * 5) / 9;
// document.write(fahrenheitTemp + "°F is " + celsiusResult + "°C");

// q7

// var item1Price = 650;
// var item2Price = 100;
// var item1Qty = 3;
// var item2Qty = 7;
// var shippingCharges = 100;

// var totalCost = (item1Price * item1Qty) + (item2Price * item2Qty) + shippingCharges;

// document.write("<h1>Shopping Cart</h1>");
// document.write("Price of item 1 is " + item1Price + "<br>");
// document.write("Quantity of item 1 is " + item1Qty + "<br>");
// document.write("Price of item 2 is " + item2Price + "<br>");
// document.write("Quantity of item 2 is " + item2Qty + "<br>");
// document.write("Shipping Charges " + shippingCharges + "<br><br>");
// document.write("Total cost of your order is " + totalCost);

// q8

// var totalMarks = 980;
// var marksObtained = 804;
// var percentage = (marksObtained / totalMarks) * 100;

// document.write("<h1>Marks Sheet</h1>");
// document.write("Total marks: " + totalMarks + "<br>");
// document.write("Marks obtained: " + marksObtained + "<br>");
// document.write("Percentage: " + percentage + "%");

// q9

// var totalPKR = (10 * 104.80) + (25 * 28);

// document.write("<h1>Currency in PKR</h1>");
// document.write("Total Currency in PKR: " + totalPKR);

// q10

// var initialNum = 5;
// var result = ((initialNum + 5) * 10) / 2;

// q11

// var currentYear = 2016;
// var birthYear = 1992;
// var age1 = currentYear - birthYear;
// var age2 = age1 - 1;

// document.write("<h1>Age Calculator</h1>");
// document.write("Current Year: " + currentYear + "<br>");
// document.write("Birth Year: " + birthYear + "<br>");
// document.write("They are either " + age2 + " or " + age1 + " years old.");

// q12

// var radius = 20;
// var pi = 3.142;
// var circumference = 2 * pi * radius;
// var area = pi * radius * radius;

// document.write("<h1>The Geometrizer</h1>");
// document.write("Radius of a circle: " + radius + "<br>");
// document.write("The circumference is: " + circumference + "<br>");
// document.write("The area is: " + area);

// q13
// var favSnack = "chocolate chip";
// var currentAge = 26;
// var maxAge = 65;
// var amountPerDay = 3;

// var totalNeeded = (maxAge - currentAge) * 365 * amountPerDay;

// document.write("<h1>The Lifetime Supply Calculator</h1>");
// document.write("Favourite Snack: " + favSnack + "<br>");
// document.write("Current age: " + currentAge + "<br>");
// document.write("Estimated Maximum Age: " + maxAge + "<br>");
// document.write("Amount of snacks per day: " + amountPerDay + "<br>");
// document.write("You will need " + totalNeeded + " " + favSnack + " to last you until the ripe old age of " + maxAge);

// ---->chapter 5 ends here math expression<----

// ---->chapter 6-9 starts here math expression<----

// q1

// var a = 10;

// document.write("Result:<br>");
// document.write("The value of a is: " + a + "<br>");
// document.write("................................................<br><br>");

// document.write("The value of ++a is: " + (++a) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of a++ is: " + (a++) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of --a is: " + (--a) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of a-- is: " + (a--) + "<br>");
// document.write("Now the value of a is: " + a + "<br>");

// q2

// var a = 2, b = 1;
// var result = --a - --b + ++b + b--;

// document.write("a is " + a + "<br>");
// document.write("b is " + b + "<br>");
// document.write("result is " + result);

// q3

// var userName = prompt("Enter your name");
// alert("WELCOME"+ " " + userName)

// q5

// var num = prompt("Enter a number:", 5);

// document.write("<h2>Table of " + num + "</h2>");

// document.write(num + " x 1 = " + (num * 1) + "<br>");
// document.write(num + " x 2 = " + (num * 2) + "<br>");
// document.write(num + " x 3 = " + (num * 3) + "<br>");
// document.write(num + " x 4 = " + (num * 4) + "<br>");
// document.write(num + " x 5 = " + (num * 5) + "<br>");
// document.write(num + " x 6 = " + (num * 6) + "<br>");
// document.write(num + " x 7 = " + (num * 7) + "<br>");
// document.write(num + " x 8 = " + (num * 8) + "<br>");
// document.write(num + " x 9 = " + (num * 9) + "<br>");
// document.write(num + " x 10 = " + (num * 10) + "<br>");

// q6

// a)
// var subject1 = prompt("Enter first subject name:");
// var subject2 = prompt("Enter second subject name:");
// var subject3 = prompt("Enter third subject name:");

// b)
// var totalMarksPerSubject = 100;

// c) & d)
// var marks1 = +prompt("Enter obtained marks for " + subject1 + ":");
// var marks2 = +prompt("Enter obtained marks for " + subject2 + ":");
// var marks3 = +prompt("Enter obtained marks for " + subject3 + ":");

// e)
// var perc1 = (marks1 / totalMarksPerSubject) * 100;
// var perc2 = (marks2 / totalMarksPerSubject) * 100;
// var perc3 = (marks3 / totalMarksPerSubject) * 100;

// var grandTotal = totalMarksPerSubject * 3;
// var totalObtained = marks1 + marks2 + marks3;
// var overallPercentage = (totalObtained / grandTotal) * 100;

// document.write("<table>");
// document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
// document.write("<tr><td>" + subject1 + "</td><td>" + totalMarksPerSubject + "</td><td>" + marks1 + "</td><td>" + perc1 + "%</td></tr>");
// document.write("<tr><td>" + subject2 + "</td><td>" + totalMarksPerSubject + "</td><td>" + marks2 + "</td><td>" + perc2 + "%</td></tr>");
// document.write("<tr><td>" + subject3 + "</td><td>" + totalMarksPerSubject + "</td><td>" + marks3 + "</td><td>" + perc3 + "%</td></tr>");
// document.write("<tr><td></td><td><b>" + grandTotal + "</b></td><td><b>" + totalObtained + "</b></td><td><b>" + overallPercentage + "%</b></td></tr>");
// document.write("</table>");

// <----chapter 6-9 ends here math expression--->

// <----chapter 9-11 starts here user input and conditional statement---->

// q1

//  var x = prompt("enter city name");
//  if (x === "karachi") {
//      console.log("Welcome to city of lights");
//  }

// q2

// var gender = prompt("Enter your gender (male/female):");
// if(gender=== "male") {
//     console.log("Good Morning Sir.");
//      alert("Good Morning Sir.");

// }else if(gender === "female") {
//     console.log("Good Morning Ma'am.");
//    alert("Good Morning Ma'am.");
// }

// q3
//  var signalColor = prompt("Enter traffic signal color (red/yellow/green):");
// if(signalColor === "red") {
//     console.log("Must Stop");
// } else if(signalColor === "yellow") {
//     console.log("Ready to Move");
// } else if(signalColor === "green") {
//     console.log("Move Now");
// }

// q4

// var fuel = prompt("Enter remaining fuel in liters:");

// if (fuel < 0.25) {
//     alert("Please refill the fuel in your car");
// }else {
//     alert("You have enough fuel.");
// }

//q5
// part a

// var a = 4;
// if (++a === 5) {
//   alert("given condition for variable a is true");
// }

// part b
// var b = 82;
// if (b++ === 83) {
//   alert("given condition for variable b is true");
// }

//part c

// var c = 12;
// if (c++ === 13) {
//   alert("condition 1 is true");
// }
// if (c === 13) {
//   alert("condition 2 is true");
// }
// if (++c < 14) {
//   alert("condition 3 is true");
// }
// if (c === 14) {
//   alert("condition 4 is true");
// }

//part d

// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost) {
//   alert("The cost equals");
// }

//part e

// if (true) {
//   alert("True");
// }
// if (false) {
//   alert("False");
// }

//part f

// if ("car" < "cat") {
//   alert("car is smaller than cat");
// }

//q6

// var subject1 = +prompt("Enter marks obtained in Subject 1:");
// var subject2 = +prompt("Enter marks obtained in Subject 2:");
// var subject3 = +prompt("Enter marks obtained in Subject 3:");

// var totalMarks = 300;
// var obtainedMarks = subject1 + subject2 + subject3;
// var percentage = (obtainedMarks / totalMarks) * 100;

// if (percentage >= 80) {
//     alert("Grade: A-one\nRemarks: Excellent");
// }
// if (percentage >= 70 && percentage < 80) {
//     alert("Grade: A\nRemarks: Good");
// }
// if (percentage >= 60 && percentage < 70) {
//     alert("Grade: B\nRemarks: You need to improve");
// }
// if (percentage < 60) {
//     alert("Grade: Fail\nRemarks: Sorry");
// }

// q7

// var secretNumber = 7;
// var userGuess = +prompt("Guess the secret number (between 1 and 10):");
// if (userGuess === secretNumber) {
//     alert("Bingo! Correct answer.");
// } else if (userGuess === secretNumber + 1 || userGuess < secretNumber) {
//     alert("Close enough to the correct answer.");
// }

// q8

// var number = +prompt("Enter a number to check if it's divisible by 3:");
// if (number % 3 === 0) {
//     alert("The number is divisible by 3.");
// } else {
//     alert("The number is not divisible by 3.");
// }

//q9

// var number = +prompt("Enter a number to check if it's even or odd:");
// if (number % 2 === 0) {
//     alert("The number is even.");
// } else {
//     alert("The number is odd.");
// }

//q10

// var temperature = +prompt("Enter the temperature:");
// if (temperature > 40) {
//     alert("It is too hot outside.");
// if (temperature > 30 && temperature <= 40) {
//     alert("The Weather today is Normal.");
// }
// if (temperature > 20 && temperature <= 30) {
//     alert("Today's Weather is cool.");
// }
// if (temperature > 10 && temperature <= 20) {
//     alert("OMG! Today's weather is so Cool.");
// }

//q11

// var firstNumber = +prompt("Enter the first number:");
// var secondNumber = +prompt("Enter the second number:");
// var operation = prompt("Enter the operation (+, -, *, /, %):");
// if (operation === "+") {
//     alert("Result: " + (firstNumber + secondNumber));
// }

// if (operation === "-") {
//     alert("Result: " + (firstNumber - secondNumber));
// }
// if (operation === "*") {
//     alert("Result: " + (firstNumber * secondNumber));
// }
// if (operation === "/") {
//     alert("Result: " + (firstNumber / secondNumber));
// }
// if (operation === "%") {
//     alert("Result: " + (firstNumber % secondNumber));
// }

// chapter 9-11 ends here user input and conditional statement---->

// <---chapter 12-13 starts here if...else & else if statement, testing set of conditions---->

//q1
// var char = prompt("Enter a character:");
// if (char >= 'A' && char <= 'Z') {
//     alert("The character is an uppercase letter.");
// }  else if (char >= 'a' && char <= 'z') {
//     alert("The character is a lowercase letter.");
// }
// else if (char >= '0' && char <= '9') {
//     alert("The character is a digit.");
// } else {
//     alert("The character is a special character.");
// }

//q2

// var num1 = +prompt("Enter the first integer:");
// var num2 = +prompt("Enter the second integer:");
// if (num1 > num2) {
//     alert("The larger number is: " + num1);
// } else if (num2 > num1) {
//     alert("The larger number is: " + num2);
// } else {
//     alert("Both numbers are equal.");
// }

//q3
// var number = +prompt("Enter a number:");
// if (number > 0) {
//     alert("The number is positive.");
// } else if (number < 0) {
//     alert("The number is negative.");
// } else {
//     alert("The number is zero.");
// }

//q4

// var char = prompt("Enter a character:");
// if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u' || char === 'A' || char === 'E' || char === 'I' || char === 'O' || char === 'U') {
//     alert("The character is a vowel.");
// } else {
//     alert("The character is not a vowel.");
// }

//q5

// var correctPassword = "yourPassword"; // Replace with your actual password
// var userPassword = prompt("Enter your password:");
// if (userPassword === "") {
//     alert("Please enter your password.");
// } else if (userPassword === correctPassword) {
//     alert("Correct! The password you entered matches the original password.");
// } else {
//     alert("Incorrect password.");
// }

//q6

// var greeting;

// var hour = 13;
// if (hour < 18) {
//     greeting = "Good day";
// } else if (hour >= 18) {
//     greeting = "Good evening";
// }
// alert(greeting);

//q7

// var time = +prompt("Enter time in 24-hour format (e.g., 1900 for 7 PM):");
// if (time >= 0000 && time < 1200) {
//     alert("Good morning!");
// } else if (time >= 1200 && time < 1700) {
//     alert("Good afternoon!");
// } else if (time >= 1700 && time < 2100) {
//     alert("Good evening!");
// } else if (time >= 2100 && time <= 2359) {
//     alert("Good night!");
// } else {
//     alert("Invalid time entered.");
// }

// <---chapter 12-13 ends here ---->

// <---chapter 14-16 starts here array---->

// 1. Empty array using JS literal notation
// var studentNamesLiteral = [];

// 2. Empty array using JS object notation
// var studentNamesObject = new Array();

// 3. Declare and initialize a strings array
// var fruits = ["Apple", "Mango", "Banana", "Orange"];

// 4. Declare and initialize a numbers array
// var numbers = [10, 20, 30, 40, 50];

// 5. Declare and initialize a boolean array
// var booleanArray = [true, false, true, false];

// 6. Declare and initialize a mixed array
// var mixedArray = ["Afif", 26, true, "Karachi"];

// 7. Education qualifications in Pakistan & display in browser

// var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

// console.log("Qualifications:");
// console.log("1) " + qualifications[0]);
// console.log("2) " + qualifications[1]);
// console.log("3) " + qualifications[2]);
// console.log("4) " + qualifications[3]);
// console.log("5) " + qualifications[4]);
// console.log("6) " + qualifications[5]);
// console.log("7) " + qualifications[6]);
// console.log("8) " + qualifications[7]);


   //q8

// var student_name = ["Michael","John","Tony"]
// var student_mark = [320,230,480]
// var total_marks = 500;
// var percentage1 = (student_mark[0] / total_marks) * 100;
// var percentage2 = (student_mark[1] / total_marks) * 100;
// var percentage3 = (student_mark[2] / total_marks) * 100;

// console.log("Score of " + student_name[0] + " is " + student_mark[0] + ". Percentage: " + percentage1 + "%");
// console.log("Score of " + student_name[1] + " is " + student_mark[1] + ". Percentage: " + percentage2 + "%");
// console.log("Score of " + student_name[2] + " is " + student_mark[2] + ". Percentage: " + percentage3 + "%");


//q9

// var colors = ["Red", "Green", "Blue"];
// console.log("Initial Colors Array:");
// console.log(colors);

// a. Add color to the beginning
// var newColorStart = prompt("Enter a color to add to the beginning of the array:");
// colors.unshift(newColorStart);
// console.log("Updated Colors Array (after adding to the beginning):");
// console.log(colors);

// b. Add color to the end
// var newColorEnd = prompt("Enter a color to add to the end of the array:");
// colors.push(newColorEnd);
// console.log("Updated Colors Array (after adding to the end):");
// console.log(colors);

// c. Add two more colors to the beginning
// colors.unshift("Purple", "Orange");
// console.log("Updated Colors Array (after adding two colors to the beginning):");
// console.log(colors);

// d. Delete the first color
// colors.shift();
// console.log("Updated Colors Array (after removing the first color):");
// console.log(colors);

// e. Delete the last color
// colors.pop();
// console.log("Updated Colors Array (after removing the last color):");
// console.log(colors);

// f. Add color at user-defined index
// var addIndex = +prompt("At which index do you want to add a color?");
// var colorName = prompt("Enter the color name you want to add:");
// colors.splice(addIndex, 0, colorName);
// console.log("Updated Colors Array (after adding color at index " + addIndex + "):");
// console.log(colors);

// g. Delete color(s) from user-defined index
// var deleteIndex = +prompt("At which index do you want to delete color(s)?");
// var deleteCount = +prompt("How many colors do you want to delete?");
// colors.splice(deleteIndex, deleteCount);
// console.log("Updated Colors Array (after deleting " + deleteCount + " color(s) from index " + deleteIndex + "):");
// console.log(colors);

//q10
// var studentScores= [320,230,480,120]
// var sort_val =studentScores.sort();

// console.log(sort_val)

//q11

// var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
// var selectedCities = cities.slice(2, 4);
// console.log("Selected Cities:");
// console.log(selectedCities);

//q12

// var arr = ["This", "is", "my", "cat"];
// var joinedString = arr.join(" ");
// console.log("Array as String:");
// console.log(joinedString);

//q13
//     const devices = [];
// devices.push("keyboard");
// devices.push("mouse");
// devices.push("printer");
// devices.push("monitor");

// console.log("Devices:");
// console.log(devices.join(","));

// console.log("Out:");
// console.log(devices.shift());

// console.log("Out:");
// console.log(devices.shift());

// console.log("Out:");
// console.log(devices.shift());

// console.log("Out:");
// console.log(devices.shift());

//q14

// const devices = [];

// devices.push("keyboard");
// devices.push("mouse");
// devices.push("printer");
// devices.push("monitor");

// console.log("Devices:" ,devices);

// console.log("Out:");
// console.log(devices.pop());

// console.log("Out:");
// console.log(devices.pop());

// console.log("Out:");
// console.log(devices.pop());

// console.log("Out:");
// console.log(devices.pop());


//q15

// var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

// console.log("<select>");
// console.log("<option value='" + manufacturers[0] + "'>" + manufacturers[0] + "</option>");
// console.log("<option value='" + manufacturers[1] + "'>" + manufacturers[1] + "</option>");
// console.log("<option value='" + manufacturers[2] + "'>" + manufacturers[2] + "</option>");
// console.log("<option value='" + manufacturers[3] + "'>" + manufacturers[3] + "</option>");
// console.log("<option value='" + manufacturers[4] + "'>" + manufacturers[4] + "</option>");
// console.log("<option value='" + manufacturers[5] + "'>" + manufacturers[5] + "</option>");
// console.log("</select>");



//chapter 14-16 ends here array---->



// chapter 17-20 starts here array and loop---->

//q1

// var multi_Arr=[[]];
// console.log(multi_Arr)

//q2

// var multi_Arr2= [[0,1,2,3],[1,0,1,2],[2,1,0,1]];

// console.log(multi_Arr2)


//q3

// for (var i = 1; i <= 10; i++) {
//     console.log(i);
// }

//q4

// var tableNum = +prompt("Enter a number to show its multiplication table");
// var tableLength = +prompt("Enter length multiplication table");

// console.log("Multiplication table of " + tableNum);
// console.log("Length " + tableLength);

// for (var i = 1; i <= tableLength; i++) {
//     console.log(tableNum + " x " + i + " = " + (tableNum * i));
// }

// q5

// var fruits = ["apple", "banana", "mango", "orange", "strawberry"];   

// for (var i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
// }

// console.log("Element at index 0 is " + fruits[0]);
// console.log("Element at index 1 is " + fruits[1]);
// console.log("Element at index 2 is " + fruits[2]);
// console.log("Element at index 3 is " + fruits[3]);
// console.log("Element at index 4 is " + fruits[4]);
 

//q6

// console.log("Counting:");
// for (var i = 1; i <= 15; i++) {
//     console.log(i);
// }

// console.log("Reverse Counting:");
// for (var i = 10; i >= 1; i--) {
//     console.log(i);
// }    


// console.log("Even:");
// for (var i = 0; i <= 20; i += 2) {
//     console.log(i);
// }

// console.log("Odd:");
// for (var i = 1; i <= 19; i += 2) {
//     console.log(i);
// }

// console.log("Series:");
// for (var i = 2; i <= 20; i += 2) {
//     console.log(i + "k");
// }

//q7

// var A = ["cake", "apple pie", "cookie", "chips", "patties"];
// var searchItem = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();
// var found = false;

// for (var i = 0; i < A.length; i++) {
//     if (A[i] === searchItem) {
//         found = true;
//         alert(searchItem + " is available at index " + i + " in our bakery.");
//         break;
//     }
// }
// if (!found) {
//     alert("We are sorry. " + searchItem + " is not available in our bakery.");
// }

//q8

// var A = [24, 53, 78, 91, 12];
// var largest = A[0];

// for (var i = 1; i < A.length; i++) {
//     if (A[i] > largest) {
//         largest = A[i];
//     }
// }

// console.log("The largest number is " + largest);

//q9

// var A = [24, 53, 78, 91, 12];
// var smallest = A[0];
// for (var i = 1; i < A.length; i++) {
//     if (A[i] < smallest) {
//         smallest = A[i];
//     }
// }
// console.log("The smallest number is " + smallest);


//q10

// for (var i = 1; i <= 20; i++) {
//     var multipleOf5 = i * 5;
//     console.log(multipleOf5);
// }

// chapter 17-20 ends here array and loop---->
 
 