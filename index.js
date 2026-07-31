const container = document.querySelector(".button-container");
const display = document.querySelector(".display");

const symbols = [
  "x",
  "AC",
  "...",
  "/",
  7,
  8,
  9,
  "*",
  4,
  5,
  6,
  "-",
  1,
  2,
  3,
  "+",
  "...",
  0,
  ".",
  "=",
];

symbols.map((element) => {
  const newbtn = document.createElement("button");
  newbtn.textContent = element;
container.appendChild(newbtn)

  newbtn.addEventListener("click", function () {
    if (element === "AC") {
        display.textContent = "";
    }
    else if (element === "x") {
        const newString = display.textContent = display.textContent.slice(0,display.textContent.length-1);
    } else if (element === "=") {
      calculate();
    } else {
        display.textContent = display.textContent + element;

      }
  });
});

function calculate() {
  const values = display.textContent.match(/(\d+\.?\d*|[\+\-\*\/])/g)


  let result = 0;

  let i = 0;
  while (i < values.length) {

    if (values[i] === "*" || values[i] === "/") {
      if (values[i] === "*") {
      result = values[i - 1] * values[i + 1];
      values.splice(i - 1, 3, result);
    } else if (values[i] === "/") {
      result = values[i - 1] / values[i + 1]
      values.splice(i - 1, 3, result);
      }
      i--;
    }else {
      i++;
    }
    display.textContent = result;
    
  }

  let total = Number(values[0]);

  for (let i = 0; i < values.length; i++) {
    if (values[i] === "+") {
      total += Number(values[i + 1])
    } else if (values[i] === "-") {
      total -= values[i + 1]
    }
    
  }
  display.textContent = total;
  console.log(values, total);
  }
