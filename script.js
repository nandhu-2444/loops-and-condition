const output = document.getElementById("output");

// FOR LOOP
function runForLoop() {
    let result = "For Loop (1 to 5): <br>";
    for (let i = 1; i <= 5; i++) {
        result += i + " ";
    }
    output.innerHTML = result;
}

// WHILE LOOP
function runWhileLoop() {
    let result = "While Loop (5 to 1): <br>";
    let i = 5;
    while (i >= 1) {
        result += i + " ";
        i--;
    }
    output.innerHTML = result;
}

// IF ELSE CONDITION
function checkNumber() {
    let number = prompt("Enter a number:");

    if (number % 2 === 0) {
        output.innerHTML = number + " is Even";
    } else {
        output.innerHTML = number + " is Odd";
    }
}

// SWITCH CONDITION
function checkDay() {
    let day = prompt("Enter a number (1-7):");
    let message;

    switch (day) {
        case "1":
            message = "Monday";
            break;
        case "2":
            message = "Tuesday";
            break;
        case "3":
            message = "Wednesday";
            break;
        case "4":
            message = "Thursday";
            break;
        case "5":
            message = "Friday";
            break;
        case "6":
            message = "Saturday";
            break;
        case "7":
            message = "Sunday";
            break;
        default:
            message = "Invalid Day";
    }

    output.innerHTML = message;
}