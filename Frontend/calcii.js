const readline = require("readline");

// create input interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function askQuestion(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

async function calculator() {
    console.log("=== SIMPLE CLI CALCULATOR ===");
    console.log("Operations: add, subtract, multiply, divide");
    console.log("Type 'exit' to stop\n");

    while (true) {
        let operation = await askQuestion("Enter operation: ");

        if (operation === "exit") {
            console.log("Calculator closed.");
            rl.close();
            break;
        }

        let a = await askQuestion("Enter first number: ");
        let b = await askQuestion("Enter second number: ");

        let num1 = Number(a);
        let num2 = Number(b);
        let result;

        switch (operation) {
            case "add":
                result = num1 + num2;
                break;

            case "subtract":
                result = num1 - num2;
                break;

            case "multiply":
                result = num1 * num2;
                break;

            case "divide":
                if (num2 === 0) {
                    result = "Cannot divide by zero";
                } else {
                    result = num1 / num2;
                }
                break;

            default:
                result = "Invalid operation";
        }

        console.log("Result:", result);
        console.log("----------------------\n");
    }
}

calculator();