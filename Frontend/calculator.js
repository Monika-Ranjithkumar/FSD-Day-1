const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });

    res.end(`
<!DOCTYPE html>
<html>
<head>
    <title>Calculator</title>
    <style>
        body {
            background: #1e1e1e;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            font-family: Arial;
        }

        .calculator {
            background: #333;
            padding: 20px;
            border-radius: 15px;
            width: 260px;
            box-shadow: 0 0 20px #000;
        }

        input {
            width: 100%;
            height: 60px;
            font-size: 24px;
            text-align: right;
            margin-bottom: 10px;
            padding-right: 10px;
            border: none;
            outline: none;
            border-radius: 8px;
        }

        button {
            width: 60px;
            height: 60px;
            font-size: 18px;
            margin: 5px;
            cursor: pointer;
            border: none;
            border-radius: 8px;
            background: #555;
            color: white;
        }

        button:hover {
            background: #777;
        }

        .row {
            display: flex;
            justify-content: space-between;
        }

        .equal {
            background: #00c853;
        }

        .clear {
            background: #d50000;
        }
    </style>
</head>

<body>

<div class="calculator">
    <input id="display" readonly>

    <div class="row">
        <button onclick="press('7')">7</button>
        <button onclick="press('8')">8</button>
        <button onclick="press('9')">9</button>
        <button onclick="press('/')">/</button>
    </div>

    <div class="row">
        <button onclick="press('4')">4</button>
        <button onclick="press('5')">5</button>
        <button onclick="press('6')">6</button>
        <button onclick="press('*')">*</button>
    </div>

    <div class="row">
        <button onclick="press('1')">1</button>
        <button onclick="press('2')">2</button>
        <button onclick="press('3')">3</button>
        <button onclick="press('-')">-</button>
    </div>

    <div class="row">
        <button onclick="press('0')">0</button>
        <button class="clear" onclick="clearDisplay()">C</button>
        <button class="equal" onclick="calculate()">=</button>
        <button onclick="press('+')">+</button>
    </div>
</div>

<script>
let display = document.getElementById("display");

function press(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}
</script>

</body>
</html>

    `);
});

// RUN ON PORT 3001
server.listen(3001, () => {
    console.log("Calculator running at http://localhost:3001");
});