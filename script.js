function convertTemperature() {

    let temperature = parseFloat(
        document.getElementById("temperature").value
    );

    let fromUnit = document.getElementById("fromUnit").value;
    let toUnit = document.getElementById("toUnit").value;

    let result;

    if (isNaN(temperature)) {
        document.getElementById("result").innerText =
            "Please enter a temperature!";
        return;
    }

    // Convert input to Celsius
    let celsius;

    if (fromUnit === "C") {
        celsius = temperature;
    } 
    else if (fromUnit === "F") {
        celsius = (temperature - 32) * 5 / 9;
    } 
    else {
        celsius = temperature - 273.15;
    }

    // Convert Celsius to selected unit
    if (toUnit === "C") {
        result = celsius;
    } 
    else if (toUnit === "F") {
        result = (celsius * 9 / 5) + 32;
    } 
    else {
        result = celsius + 273.15;
    }

    document.getElementById("result").innerText =
        result.toFixed(2) + " " + toUnit;
}

function resetConverter() {

    document.getElementById("temperature").value = "";

    document.getElementById("fromUnit").value = "C";

    document.getElementById("toUnit").value = "F";

    document.getElementById("result").innerText =
        "Your result will appear here";
}