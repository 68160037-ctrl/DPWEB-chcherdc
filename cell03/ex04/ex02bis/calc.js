$(document).ready(function () {
    setInterval(function () {
        alert("Please, use me...");
    }, 30000);

    function isPositiveInteger(value) {
        return /^\d+$/.test(value.trim());
    }

    $("#calcForm").on("submit", function (event) {
        event.preventDefault();

        const leftRaw = $("#leftOperand").val();
        const rightRaw = $("#rightOperand").val();
        const operator = $("#operator").val();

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
});
