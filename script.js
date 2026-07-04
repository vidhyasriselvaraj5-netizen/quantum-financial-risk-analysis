function predict() {

    let amount = document.getElementById("amount").value;
    let time = document.getElementById("time").value;
    let location = document.getElementById("location").value;

    if (amount === "" || time === "" || location === "") {
        document.getElementById("result").innerText = "Please fill all fields.";
        return;
    }

    amount = Number(amount);
    location = Number(location);

    let result = "";

    if (amount > 100000 && time === "PM" && location >= 8) {
        result = "❌ HIGH FRAUD RISK\nReason:\nLarge transaction at night in a high-risk location.";
    } else if (amount > 50000 && location >= 5) {
        result = "⚠ MEDIUM RISK\nReason:\nHigh amount with moderate location risk.";
    } else if (location >= 9) {
        result = "⚠ HIGH LOCATION RISK\nReason:\nTransaction from a suspicious location.";
    } else {
        result = "✅ SAFE TRANSACTION\nNo major fraud indicators detected.";
    }

    document.getElementById("result").innerText = result;
}