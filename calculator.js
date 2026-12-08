
function addValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function calculate() {
    let display = document.getElementById("display");

    try {
        let expression = display.value;

        if (!/^[0-9+\-*/().%\s]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        display.value = Function(
            '"use strict"; return (' + expression + ')'
        )();

    } catch {
        display.value = "Error";
    }
}
