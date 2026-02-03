//Part1 Variables
const birthYear = 2001; //If try to update, error: Attempt to assign to const or readonly variable
let age = 24;
function howLongToSpecificYear(year) {
    return year - age;
}

//---------------------------------------------------------------------
//Part2 Data Types
const slogan = "Be happy, be nice :)";
let number = 12345;
let flag = 5 > 0;
let unknown = null;
let unseen;

console.log(typeof(slogan) + "\n"); //return string
console.log(typeof(number) + "\n"); //return number
console.log(typeof(flag) + "\n"); //return boolean
console.log(typeof(unknown) + "\n"); //return object
console.log(typeof(unseen) + "\n"); //return undefined

//---------------------------------------------------------------------
//Part3 Arrays
let favoriteFood = ["Apple", "Banana", "Chocolate", "Dumpling", "Egg"];
favoriteFood.push("Fries");
console.log(favoriteFood.indexOf("Egg") + "\n");
favoriteFood.splice(0, 1); //Or .shift() to remove the first value;
console.log(favoriteFood.indexOf("Egg" + "\n"));
favoriteFood = favoriteFood.map(food => food.toUpperCase());
console.log(favoriteFood);

//---------------------------------------------------------------------
//Part4 Object
let student = {
    name: "Yuchen Jiang",
    myAge: 24,
    course: ["CISC3140", "CISC3220", "CISC3320", "..."],
    isEnrolled: true
}
student.GPA = 3.8;
const secondCourse = student.course[1];
let {name, myAge} = student;
name = "Yuchen";
age = 25;

//---------------------------------------------------------------------
//Part5 Functions
//sum up two numbers;
function sum(num1, num2) {
    return num1 + num2;
}

//rewrite sum function as arrow function
const arrowSum = (num1, num2) => num1 + num2;

//Given an array and return the maximum number;
function max(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        max = Math.max(max, arr[i]);
    }
    return max;
}

//Given a string and revise its order;
function reviseString(str) {
    return str.split('').reverse().join('');
}

const myStr = "hello there!";
console.log(reviseString(myStr));

//---------------------------------------------------------------------
//Part6 BONUS: Browser vs Node.js
/*
   1. (a) JS is usually for the frontend and Node.js for the backend.
   1. (b) JS is usually runs on the browser and Node.js is on the operating system.
   1. (c) JS is usually interacting with DOM (Document Object Model),
          while Node.js is more interacting with filesystem access functionality.

   2. The window object is a global object in a web browser environment. Node.js does not
      have such object, instead, it has its own "global" object for functionality and access.

   3. "global" object is for Node.js to have its own functionality and variables accesses.
      It can be accessed from any module or function in the application.
*/