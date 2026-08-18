const display = document.getElementById("display");


// Add value to display
function appendValue(value) {
    display.value += value;
}


// Clear everything
function clearDisplay() {
    display.value = "";
}


// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}


// Calculate result
function calculate() {

    try {

        if (display.value === "") {
            return;
        }

        let expression = display.value;

        // Check for invalid characters
        if (!/^[0-9+\-*/%.]+$/.test(expression)) {
            display.value = "Error";
            return;
        }

        let result = eval(expression);

        if (!Number.isFinite(result)) {
            display.value = "Error";
            return;
        }

        display.value = result;

    } catch (error) {

        display.value = "Error";

    }
}