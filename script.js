const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

// Add click event to all buttons
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      currentInput = "";
      display.value = "";
    } 
    else if (value === "DEL") {
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput;
    } 
    else if (value === "=") {
      calculateResult();
    } 
    else {
      currentInput += value;
      display.value = currentInput;
    }
  });
});

// Function to calculate result
function calculateResult() {
  try {
    currentInput = eval(currentInput).toString();
    display.value = currentInput;
  } catch {
    display.value = "Error";
    currentInput = "";
  }
}

// Keyboard Support
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (!isNaN(key) || "+-*/.%".includes(key)) {
    currentInput += key;
    display.value = currentInput;
  } 
  else if (key === "Enter") {
    calculateResult();
  } 
  else if (key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
  } 
  else if (key === "Escape") {
    currentInput = "";
    display.value = "";
  }
});