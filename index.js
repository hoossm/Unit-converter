/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

let length = document.getElementById("length")
let volume = document.getElementById("volume")
let mass = document.getElementById("mass")
let userInput = document.getElementById("input")
let convertBtn = document.getElementById("convert-btn")


convertBtn.addEventListener("click", function () {
    let value = Number(userInput.value)
    let lengthFeetValue = value * 3.2808398950131
    let lengthMeterValue = value / 3.2808398950131
    let volumeGallonValue = value * 0.26417205
    let volumeLiterValue = value / 0.26417205
    let massPoundValue = value * 2.2046226218487757
    let massKilogramValue = value / 2.2046226218487757

    length.innerHTML = `${value} meters = ${lengthFeetValue.toFixed(3)} feet | ${value} feet = ${lengthMeterValue.toFixed(3)} meters`
    volume.innerHTML = `${value} liters = ${volumeGallonValue.toFixed(3)} gallons | ${value} gallons = ${volumeLiterValue.toFixed(3)} liters`
    mass.innerHTML = `${value} kilos = ${massPoundValue.toFixed(3)} pounds | ${value} pounds = ${massKilogramValue.toFixed(3)} kilos`

    userInput.value = ""
})


