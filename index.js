// 1. Reverse a string
function reverseText() {
    let text = document.getElementById("textInput").value;
    let result = "";

    // go through letters backwards
    for (let i = text.length - 1; i >= 0; i--) {
        result += text[i];
    }

    document.getElementById("reverseOutput").innerText = "Reversed: " + result;
}

// 2. Check if number is a palindrome
function checkIfPalindrome() {
    let num = document.getElementById("numberInput").value;
    let reversed = "";

    for (let i = num.length - 1; i >= 0; i--) {
        reversed += num[i];
    }

    if (num === reversed) {
        document.getElementById("palindromeOutput").innerText = num + " is a palindrome!";
    } else {
        document.getElementById("palindromeOutput").innerText = num + " is not a palindrome.";
    }
}

// 3. Tip calculator
function findTotal() {
    let subtotal = Number(document.getElementById("billAmount").value);
    let percent = Number(document.getElementById("tipPercent").value);

    if (isNaN(subtotal) || isNaN(percent)) {
        document.getElementById("totalOutput").innerText = "Please enter numbers!";
        return;
    }

    let tip = (subtotal * percent) / 100;
    let total = subtotal + tip;

    document.getElementById("totalOutput").innerText =
        "Tip: $" + tip.toFixed(2) + " | Total: $" + total.toFixed(2);
}
