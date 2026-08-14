const currentValue = document.getElementById("current-value");

const previousValue = document.getElementById("previous-value");

const numberButtons = document.querySelectorAll(".number");

const operatorButtons = document.querySelectorAll(".operator");

const clearButton = document.querySelector('[data-action="clear"]');

const deleteButton = document.querySelector('[data-action="delete"]');

const equalsButton = document.querySelector('[data-action="calculate"]');


let currentNumber = "";

let previousNumber = "";

let operator = "";


// ========================================
// DISPLAY NUMBER
// ========================================

function updateDisplay() {

    currentValue.textContent =
        currentNumber || "0";

    previousValue.textContent =
        previousNumber && operator
            ? `${previousNumber} ${operator}`
            : "";

}


// ========================================
// NUMBER BUTTONS
// ========================================

numberButtons.forEach(button => {

    button.addEventListener("click", () => {

        const number =
            button.dataset.number;


        // Prevent multiple decimal points

        if (
            number === "." &&
            currentNumber.includes(".")
        ) {
            return;
        }


        // Prevent multiple leading zeros

        if (
            currentNumber === "0" &&
            number !== "."
        ) {
            currentNumber = "";
        }


        currentNumber += number;

        updateDisplay();

    });

});


// ========================================
// OPERATOR BUTTONS
// ========================================

operatorButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (currentNumber === "") {
            return;
        }


        if (previousNumber !== "") {

            calculate();

        }


        previousNumber = currentNumber;

        currentNumber = "";

        operator = button.dataset.operator;

        updateDisplay();

    });

});


// ========================================
// CALCULATE
// ========================================

equalsButton.addEventListener(
    "click",
    calculate
);


function calculate() {

    if (
        previousNumber === "" ||
        currentNumber === "" ||
        operator === ""
    ) {
        return;
    }


    const previous =
        parseFloat(previousNumber);

    const current =
        parseFloat(currentNumber);


    let result;


    switch (operator) {

        case "+":
            result = previous + current;
            break;

        case "-":
            result = previous - current;
            break;

        case "*":
            result = previous * current;
            break;

        case "/":

            if (current === 0) {

                currentNumber = "Error";

                previousNumber = "";

                operator = "";

                updateDisplay();

                return;
            }

            result = previous / current;

            break;

        case "%":
            result = previous % current;
            break;

        default:
            return;
    }


    currentNumber =
        String(
            Number(result.toFixed(10))
        );

    previousNumber = "";

    operator = "";

    updateDisplay();

}


// ========================================
// CLEAR
// ========================================

clearButton.addEventListener(
    "click",
    () => {

        currentNumber = "";

        previousNumber = "";

        operator = "";

        updateDisplay();

    }
);


// ========================================
// DELETE
// ========================================

deleteButton.addEventListener(
    "click",
    () => {

        currentNumber =
            currentNumber.slice(0, -1);

        updateDisplay();

    }
);


// ========================================
// KEYBOARD SUPPORT
// ========================================

document.addEventListener(
    "keydown",
    event => {

        const key = event.key;


        // Numbers

        if (
            (key >= "0" && key <= "9") ||
            key === "."
        ) {

            if (
                key === "." &&
                currentNumber.includes(".")
            ) {
                return;
            }

            currentNumber += key;

            updateDisplay();

        }


        // Operators

        if (
            key === "+" ||
            key === "-" ||
            key === "*" ||
            key === "/"
        ) {

            if (currentNumber === "") {
                return;
            }

            previousNumber = currentNumber;

            currentNumber = "";

            operator = key;

            updateDisplay();

        }


        // Enter = Calculate

        if (key === "Enter") {

            calculate();

        }


        // Escape = Clear

        if (key === "Escape") {

            currentNumber = "";

            previousNumber = "";

            operator = "";

            updateDisplay();

        }


        // Backspace = Delete

        if (key === "Backspace") {

            currentNumber =
                currentNumber.slice(0, -1);

            updateDisplay();

        }

    }
);


// Initial display

updateDisplay();