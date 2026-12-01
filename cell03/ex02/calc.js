const form = document.getElementById("calcForm");

setInterval(function () {
    alert("Please, use me...");
}, 30000);

function isPositiveInteger(value) {
    return /^\d+$/.test(value.trim());
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const leftRaw = document.getElementById("leftOperand").value;
    const rightRaw = document.getElementById("rightOperand").value;
    const operator = document.getElementById("operator").value;

    if (!isPositiveInteger(leftRaw) || !isPositiveInteger(rightRaw)) {
        alert("Error :(");
        return;
    }

    const left = parseInt(leftRaw, 10);
    const right = parseInt(rightRaw, 10);

    if ((operator === "/" || operator === "%") && right === 0) {
        console.log("It's over 9000!");
        alert("It's over 9000!");
        return;
    }

    let result;
    switch (operator) {
        case "+":
            result = left + right;
            break;
        case "-":
            result = left - right;
            break;
        case "*":
            result = left * right;
            break;
        case "/":
            result = left / right;
            break;
        case "%":
            result = left % right;
            break;
    }

    console.log(result);
    alert(result);
});
