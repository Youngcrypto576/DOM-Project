const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
let currentInput = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      currentInput = "";
      display.value = "";
    } 
    else if (value === "=") {
      try {
        currentInput = currentInput.replace(/×/g, "*").replace(/÷/g, "/");
        display.value = eval(currentInput);
        currentInput = display.value;
      } catch {
        display.value = "Error";
        currentInput = "";
      }
    } 
    else {
      currentInput += value;
      display.value = currentInput;
    }
  });
});


/*Task 2
JavaScript Built-in Objects
Math → Handles numbers, calculations (e.g., Math.random(), Math.round()).

Date   > Works with dates and times (e.g., new Date(), getFullYear()).

String > For text manipulation (e.g., toUpperCase(), slice()).

Array  > For lists/collections (e.g., push(), map()).

Object > Base object for creating structured data (e.g., Object.keys()).

JSON   > For working with JSON data (e.g., JSON.stringify(), JSON.parse()).

RegExp > For pattern matching with regular expressions.

Number, Boolean, BigInt → For numeric and logical operations.

//Methods,Usage,Properties//
String
Properties: length

Methods:

Search → indexOf(), includes(), match()

Manipulation → slice(), substring(), toUpperCase(), toLowerCase(), replace()

Usage: Text handling and manipulation.

Array

Properties: length

Methods:

Add/Remove → push(), pop(), shift(), unshift()

Loop/Transform → map(), filter(), forEach(), reduce()

Search → indexOf(), find()

Usage: Storing and working with lists of data.

5. Object

Properties: Key-value pairs

Methods: Object.keys(), Object.values(), Object.entries(), Object.assign()

Usage: Representing structured data and collections.


 //Task 3//
 Truthy Values

Any value that is considered true when converted to a Boolean.

Examples:

Non-empty strings → "Hello", "0"

Non-zero numbers → 1, -5, 3.14

Objects & Arrays → {}, []

Functions → function() {}

Boolean true

 Usage:

if ("hello") {
  console.log("This runs because 'hello' is truthy");
}

 Falsy Values

Values that become false when converted to Boolean.

Only 7 falsy values in JavaScript:

false

0

-0

0n (BigInt zero)

"" (empty string)

null

undefined*/