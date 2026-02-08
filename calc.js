// Get the screen element using getElementById
function getScreen() {
    return document.getElementById("screen");
}

// Function to append numbers to screen
function appendValue(val) {
    const screen = getScreen();
    if (screen.value === "Error") {
        screen.value = "";
    }
    screen.value += val;
}

// Function to append operators
function appendOp(op) {
    const screen = getScreen();
    if (screen.value === "Error") return;
    
    // Don't allow starting with operator (except decimal)
    if (screen.value === "" && op !== '.') return;
    
    const lastChar = screen.value.slice(-1);
    
    // Don't allow multiple operators in a row
    if (['+', '-', '*', '/', '.', '%'].includes(lastChar)) return;
    
    screen.value += op;
}

// Function to clear all
function clearAll() {
    getScreen().value = "";
}

// Function to delete one character
function deleteOne() {
    const screen = getScreen();
    if (screen.value === "Error") { 
        screen.value = ""; 
        return; 
    }
    screen.value = screen.value.slice(0, -1);
}

// Function to calculate result
function calculateResult() {
    const screen = getScreen();
    if (screen.value === "" || screen.value === "Error") return;
    
    const expression = screen.value;
    const lastChar = expression.slice(-1);
    
    // Don't calculate if last character is an operator
    if (['+', '-', '*', '/', '.', '%'].includes(lastChar)) return;
    
    try {
        // Replace symbols with JavaScript operators
        const jsExpression = expression
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/−/g, '-');
        
        const result = eval(jsExpression);
        
        if (!isFinite(result)) {
            screen.value = "Error";
        } else {
            screen.value = String(result);
        }
    } catch (e) {
        screen.value = "Error";
    }
}