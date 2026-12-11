//q1

// let age = 20;

// if (age >= 18) {
//     console.log("You are eligible");
// } else {
//     console.log("You are not eligible");
// }

//q2

// let studentName = "Syed Muhammad Afif";
// let uppercaseName = studentName.toUpperCase();

// let totalCharacters = studentName.length;
// let check_name = studentName.includes("Afif");

// console.log("Uppercase Name:", uppercaseName);

// console.log("Total Characters:", totalCharacters);

// console.log("Contains Afif:", check_name);


//q3

// let number = +prompt("Enter your number");

// if (number === 0) {
//   console.log("Zero");
// } else {

//   if (number > 0) {
//     console.log("Positive");
//   } else {
//     console.log("Negative");
//   }

//   if (number % 2 === 0) {
//     console.log("Even");
//   } else {
//     console.log("Odd");
//   }
// }


//q4

// for (let i = 1; i <= 10; i++) {

//     if (i % 2 !== 0) {
//       continue;
//     }

//     console.log(i);
//   }


//q5

// let students = ["Ali", "Ahmed", "Sara", "Usman"];

// students.push("afif")
// students.shift();
// console.log("Total Students:", students.length);
// console.log("Complete Array:", students);



//q6

// function calculateGrade(marks) {
//     if (marks >= 80) {

//       return "A Grade";

//     } else if (marks >= 70) {

//       return "B Grade";
//     } else if (marks >= 60) {
//       return "C Grade";
//     } else if (marks >= 50) {
//       return "D Grade";
//     } else {
//       return "Fail";
//     }
//   }

//   console.log("Marks 85:", calculateGrade(85));

//   console.log("Marks 74:", calculateGrade(74));

//   console.log("Marks 62:", calculateGrade(62));

//   console.log("Marks 55:", calculateGrade(55));

//   console.log("Marks 40:", calculateGrade(40)); 



//q7

//   const numbers = [10, 25, 30, 45, 50, 65, 70];
//   let sum = 0;

// for (let i = 0; i < numbers.length; i++) {
//   if (numbers[i] > 30) {
//     console.log(numbers[i]);
//   }
//   sum += numbers[i];
// }

// const average = sum / numbers.length;

// console.log("Sum:", sum);
// console.log("Average:", average);



//q8

// let text = "javascript";
// let vowelCount = 0;

// for (let i = 0; i < text.length; i++) {
//   let char = text[i];
//   console.log(char); 


//   if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
//     vowelCount++;
//   }
// }

// console.log("Total Vowels:", vowelCount);


//q9



//     function findMinMax(arr) {
//     if (arr.length === 0) return null; 

//     let smallest = arr[0];
//     let largest = arr[0];

//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] < smallest) {
//             smallest = arr[i];
//         } else if (arr[i] > largest) {
//             largest = arr[i];
//         }
//     }

//     return { smallest, largest };
// }

// const numbers = [12, -5, 43, 8, 99, 2];
// console.log(findMinMax(numbers)); 