
const display = document.getElementById("display");

let currentValue = "0";
let firstValue = null;
let operator = null;
let waitingForSecond = false;

// 画面を更新
function updateDisplay() {
  display.textContent = currentValue;
}

// 数字を入力
function inputNumber(number) {
  if (waitingForSecond) {
    currentValue = number;
    waitingForSecond = false;
  } else {
    currentValue =
      currentValue === "0" ? number : currentValue + number;
  }
  updateDisplay();
}

// 小数点を入力
function inputDecimal() {
  if (waitingForSecond) {
    currentValue = "0.";
    waitingForSecond = false;
  } else if (!currentValue.includes(".")) {
    currentValue += ".";
  }
  updateDisplay();
}

// 計算する
function calculate(a, b, op) {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b === 0 ? "Error" : a / b;
    case "%":
      return a % b;
  }
}

// 計算結果をきれいに表示
function formatResult(number) {
  if (!Number.isFinite(number)) return "Error";
  return String(Number(number.toPrecision(12)));
}

// 計算記号を選択
function chooseOperator(nextOperator) {
  const inputValue = Number(currentValue);

  if (currentValue === "Error") return;

  if (operator && !waitingForSecond) {
    const result = calculate(
      firstValue,
      inputValue,
      operator
    );

    currentValue = formatResult(result);
    firstValue = result;
    updateDisplay();
  } else {
    firstValue = inputValue;
  }

  operator = nextOperator;
  waitingForSecond = true;
}

// 計算結果を表示
function showResult() {
  if (operator === null || waitingForSecond) return;

  const secondValue = Number(currentValue);
  const result = calculate(
    firstValue,
    secondValue,
    operator
  );

  currentValue = formatResult(result);
  firstValue = null;
  operator = null;
  waitingForSecond = true;

  updateDisplay();
}

// 全消去
function clearCalculator() {
  currentValue = "0";
  firstValue = null;
  operator = null;
  waitingForSecond = false;
  updateDisplay();
}

// 最後の数字を削除
function backspace() {
  if (waitingForSecond || currentValue === "Error") return;

  currentValue = currentValue.slice(0, -1) || "0";
  updateDisplay();
}

// ボタン操作
document.querySelector(".buttons").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const action = button.dataset.action;
  const value = button.dataset.value;

  if (action === "number") {
    inputNumber(value);
  } else if (action === "decimal") {
    inputDecimal();
  } else if (action === "operator") {
    chooseOperator(value);
  } else if (action === "equals") {
    showResult();
  } else if (action === "clear") {
    clearCalculator();
  } else if (action === "backspace") {
    backspace();
  }
});
