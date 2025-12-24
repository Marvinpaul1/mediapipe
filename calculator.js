const one = document.getElementById("calBtn1");
const two = document.getElementById("calBtn2");
const three = document.getElementById("calBtn3");
const four = document.getElementById("calBtn4");
const five = document.getElementById("calBtn5");
const six = document.getElementById("calBtn6");
const seven = document.getElementById("calBtn7");
const eight = document.getElementById("calBtn8");
const nine = document.getElementById("calBtn9");
const zero = document.getElementById("calBtn0");
const plusSign = document.getElementById("cal-plus-Btn");
const equalSign = document.getElementById("cal-equal-Btn");
const clearBtn = document.getElementById("clear-Btn");
const answerBox = document.getElementById("answer-display");
const divideBtn = document.getElementById("cal-divd-Btn");
const dotBtn = document.getElementById("dot-Btn");
const multplyBtn = document.getElementById("cal-mult-Btn");
const modulusBtn = document.getElementById("modulus-Btn");
const subtractBtn = document.getElementById("calBtn-min");
const rightBracketBtn = document.getElementById("right-brack-Btn");
const leftBracketBtn = document.getElementById("left-brack-Btn");

let calculation = localStorage.getItem("calculation") || "";

// function updateCalculation(number) {
//   if (number === "1") {
//     calculation += "1";
//   } else if (number === "2") {
//     calculation += "2";
//   } else if (number === "3") {
//     calculation += "3";
//   } else if (number === "4") {
//     calculation += "4";
//   } else if (number === "5") {
//     calculation += "5";
//   } else if (number === "6") {
//     calculation += "6";
//   } else if (number === "7") {
//     calculation += "7";
//   } else if (number === "9") {
//     calculation += "9";
//   } else if (number === "0") {
//     calculation += "0";
//   } else if (number === "+") {
//     calculation += number;
//   } else if (number === "=") {
//     calculation = eval(calculation);
//   } else if (number === "clear") {
//     calculation = "";
//   }
//   return calculation;
// }

// Shorter Version
function updateCalculation(number) {
  if (number === "=") {
    calculation = eval(calculation);
  } else if (number === "clear") {
    calculation = "";
    localStorage.removeItem("calculation");
  } else {
    calculation += number;
  }
  localStorage.setItem("calculation", calculation);
  updateDisplay();
  return calculation;
}

function updateDisplay() {
  const display = document.getElementById("answer-display");
  if (display) {
    display.value = calculation || "";
  }
}

one.onclick = () => {
  console.log(updateCalculation("1"));
};

two.onclick = () => {
  console.log(updateCalculation("2"));
};

three.onclick = () => {
  console.log(updateCalculation("3"));
};

four.onclick = () => {
  console.log(updateCalculation("4"));
};

five.onclick = () => {
  console.log(updateCalculation("5"));
};

six.onclick = () => {
  console.log(updateCalculation("6"));
};

seven.onclick = () => {
  console.log(updateCalculation("7"));
};

eight.onclick = () => {
  console.log(updateCalculation("8"));
};

nine.onclick = () => {
  console.log(updateCalculation("9"));
};

zero.onclick = () => {
  console.log(updateCalculation("0"));
};

plusSign.onclick = () => {
  console.log(updateCalculation("+"));
};

multplyBtn.onclick = () => {
  console.log(updateCalculation("*"));
};

divideBtn.onclick = () => {
  console.log(updateCalculation("/"));
};

equalSign.onclick = () => {
  console.log(updateCalculation("="));
};

clearBtn.onclick = () => {
  console.log(updateCalculation("clear"));
};

rightBracketBtn.onclick = () => {
  console.log(updateCalculation(")"));
};

leftBracketBtn.onclick = () => {
  console.log(updateCalculation("("));
};

dotBtn.onclick = () => {
  console.log(updateCalculation("."));
};

modulusBtn.onclick = () => {
  console.log(updateCalculation("%"));
};

subtractBtn.onclick = () => {
  console.log(updateCalculation("-"));
};
