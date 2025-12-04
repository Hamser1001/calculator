// the number buttons
const zero = document.getElementById("zero-button");
const one = document.getElementById("one");
const two = document.getElementById("two");
const three = document.getElementById("three");
const four = document.getElementById("four");
const five = document.getElementById("five");
const six = document.getElementById("six");
const seven = document.getElementById("seven");
const eight = document.getElementById("eight");
const nine = document.getElementById("nine");

// the opertator buttons
const dived = document.getElementById("divide-button");
const multiple = document.getElementById("multiple-button");
const minus = document.getElementById("minus-button");
const plus = document.getElementById("plus-button");
const equal = document.getElementById("equal-button");

// the action buttons
const clearField = document.getElementById("clear-button");
const deleteLastNumber = document.getElementById("delete-button");

// text Filed that appears the operation
const textField = document.getElementById("operation-field");
const results = document.getElementById("results");

let textArray = []


// make the number button works here ....
document.querySelectorAll(".btn-value").forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.value;
        textArray.push(value);
        textField.innerText = textArray.join("");
    })
});

// delete last number button
deleteLastNumber.addEventListener("click", () => {
    textArray.pop();
    textField.innerText = textArray.join("") || "0";
})

// clear button
clearField.addEventListener("click", () => {
    textField.innerText = "0";
    results.innerText = "0";
    textArray = [];
})


const infixToFunction = {
    "+": (x, y) => x + y,
    "-": (x, y) => x - y,
    "*": (x, y) => x * y,
    "/": (x, y) => x / y,
}

// Recursively resolves high-precendece on a string
function highPrecedence(str) {
    const regex = /([\d.]+)([*\/])([\d.]+)/;
    const str2 = infixEval(str, regex);
    return str === str2 ? str : highPrecedence(str2);
}

function infixEval(str, regex) {
    return str.replace(regex, (_match, arg1, operator, arg2) =>
        infixToFunction[operator](parseFloat(arg1), parseFloat(arg2))
    );
}


function evaluateLowPrecedence(str) {
    const regex = /([\d.]+)([+-])([\d.]+)/;
    let str2 = str.replace(regex, (_match, arg1, operator, arg2) =>
        infixToFunction[operator](parseFloat(arg1), parseFloat(arg2))
    );
    return str === str2 ? str : evaluateLowPrecedence(str2);
}

// Equal button
equal.addEventListener("click", () => {
    // console.log(textArray);
    const high = highPrecedence(textArray.join(""));
    const result = evaluateLowPrecedence(high);
    results.innerText = result;

})