const amount = document.getElementById("amount")
const fromCurrency = document.getElementById("fromCurrency")
const toCurrency = document.getElementById("toCurrency")
const result = document.getElementById("result")
const convertBtn = document.getElementById("convertBtn")

convertBtn.addEventListener("click", convertCurrency)

async function convertCurrency(){

const value = amount.value

if(value === ""){
result.textContent = "Enter amount"
return
}

const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency.value}`)

const data = await response.json()

const rate = data.rates[toCurrency.value]

const converted = value * rate

result.textContent = `${value} ${fromCurrency.value} = ${converted.toFixed(2)} ${toCurrency.value}`

saveLastCurrency()
}

function saveLastCurrency(){

localStorage.setItem("fromCurrency", fromCurrency.value)
localStorage.setItem("toCurrency", toCurrency.value)

}

window.onload = function(){

const savedFrom = localStorage.getItem("fromCurrency")
const savedTo = localStorage.getItem("toCurrency")

if(savedFrom) fromCurrency.value = savedFrom
if(savedTo) toCurrency.value = savedTo

}