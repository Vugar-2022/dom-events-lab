/*-------------------------------- Constants --------------------------------*/

const numbers = document.querySelectorAll(".number");
const display = document.querySelector(".display");
const operators = document.querySelectorAll(".operator");
const equals = document.querySelector(".equals");

/*-------------------------------- Variables --------------------------------*/
let firstNumber = null;
let operator = null;
let secondNumber = null;

/*------------------------ Cached Element References ------------------------*/

/*----------------------------- Event Listeners -----------------------------*/
numbers.forEach((number) => {
  number.addEventListener("click", handleNumberInput);
});

operators.forEach((operator) => {
  operator.addEventListener("click", handleOperatorInput);
});
equals.addEventListener("click", handleEqualsInput);

/*-------------------------------- Functions --------------------------------*/
// If I click on a number, it needs to show on the display
// I need to query selector the display div and store it in a cached variable
// I need have an event listener on numbers, 'click'
// Once I click, I need to get the number value
// I need to update the text content of the display div to be the number I clicked on
// When I click another number, it needs to append to the exisiting number on display

function handleNumberInput(event) {
  const numberValue = event.target.innerText;
  const newDisplay = display.innerText + numberValue;
  updateDisplay(newDisplay);
}

// I need first query select all operators
// I need to add a click event listener to all of the operators
// I need to create a global variable (let) to stor the first number!
// Inside handleOperatorInput, When I click on operator, I need to store the first number in the global variable
// I need to show operator on display inside handleOperatorInput
// I need to store operator value in a global variable

// Inside handleOperatorInput function, I need to check if the value is C
// If value is C it should clear display and reset initial values.
// If value is not C then operation should continue
function handleOperatorInput(event) {
  const operatorValue = event.target.innerText;
  if (operatorValue === "C") {
    updateDisplay("");
    firstNumber = null;
    secondNumber = null;
    operator = null;
  } else {
    firstNumber = Number(display.innerText);
    updateDisplay(firstNumber + operatorValue);
    operator = operatorValue;
  }
}

// I need first query select equals div
// Then I need to add event listener to it
// Then I need to store the second number in the global variable (let)
// Then i need to get the result and dislplay it

function handleEqualsInput() {
  const displaySplit = display.innerText.split(operator);
  secondNumber = Number(displaySplit[1]);
  const result = getResult();
  updateDisplay(result);
}

/*-------------------------------- Helper Functions --------------------------------*/

function updateDisplay(value) {
  display.innerText = value;
}

function getResult() {
  let result = null;

  if (operator === "+") {
    result = firstNumber + secondNumber;
  } else if (operator === "-") {
    result = firstNumber - secondNumber;
  } else if (operator === "*") {
    result = firstNumber * secondNumber;
  } else {
    result = firstNumber / secondNumber;
  }
  return result;
}

// const myStr = "Hello, World";
// const splitStr = myStr.split(", "); // ["Hello", "World"]
// const world = splitStr[1];
// console.log(world);
// Number(mtStr)
