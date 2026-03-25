const history = []
function addToHistory(num1, num2, operator, result) {
  const calculation = {
    num1: num1,
    num2: num2,
    operator: operator,
    result: result
  };

  history.push(calculation);
}

function add (a, b) {
    const result = a + b
    addToHistory(a, b, "+", result)
    return result
}
const finali = add(2, 3)
console.log(finali)

function subtract(a, b) {
  const result = a - b;
  addToHistory(a, b, "-", result);
  return result;
}
function multiply(a, b) {
  const result = a * b;
  addToHistory(a, b, "*", result);
  return result;
}
 function divide(a, b) {
  if (b === 0) {
    console.log("Error: Cannot divide by zero");
    return null;
  }

  const result = a / b;
  addToHistory(a, b, "/", result);
  return result;
}
function displayHistory() {
  if (history.length === 0) {
    console.log("No calculations yet.");
    return;
  }

  history.forEach((calc, index) => {
    console.log(
      `${index + 1}. ${calc.num1} ${calc.operator} ${calc.num2} = ${calc.result}`
    );
  });
}
