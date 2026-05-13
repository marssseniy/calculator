const resultElement = document.getElementById("result");
const input1 = document.getElementById("input1");
const input2 = document.getElementById("input2");
const submitBtn = document.getElementById("submit");
const plusBtn = document.getElementById("plus");
const minusBtn = document.getElementById("minus");
const multiplyBtn = document.getElementById("multiply");
const divideBtn = document.getElementById("divide");
let action = "+";

plusBtn.onclick = function () {
  action = "+";
};

minusBtn.onclick = function () {
  action = "-";
};

multiplyBtn.onclick = function () {
  action = "*";
};

divideBtn.onclick = function () {
  action = "/";
};

function printResult(res) {
  console.log("Result to print", res);
  if (res < 0) {
    resultElement.style.color = "red";
  } else {
    resultElement.style.color = "blue";
  }
  resultElement.textContent = res;
}

function computeNumbersWithAction(inp1, inp2, actionSymbol) {
  const num1 = +inp1.value;
  const num2 = +inp2.value;

  if (actionSymbol == "-") {
    return num1 - num2;
  } else if (actionSymbol == "*") {
    return num1 * num2;
  } else if (actionSymbol == "/") {
    return num1 / num2;
  } else {
    return num1 + num2;
  }
}

submitBtn.onclick = function () {
  const result = computeNumbersWithAction(input1, input2, action);
  printResult(result);
};
