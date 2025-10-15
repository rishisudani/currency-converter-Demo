// Replace this with your actual API key from CurrencyBeacon
const API_KEY = "ALcyJj9ZWJVUcJFsZTzgiSCM3rvQwbDm";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const msg = document.querySelector(".msg");

const Base_URL = "https://api.currencybeacon.com/v1/convert";

const fromCurrency = document.querySelector(".from select");
const toCurrency = document.querySelector(".to select");

for (let select of dropdowns) {
    for (currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if (select.name === "from" && currCode === "INR") {
            newOption.selected = "selected";
        }
        else if (select.name === "to" && currCode === "USD") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    };

    select.addEventListener("change", (evt) =>{
        updateFlag(evt.target);
    });
};

const updateFlag = (element) => {
    let currCode = element.value;
    let counrtyCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${counrtyCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}

btn.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let amountInput = document.querySelector(".amount input");
    let amtValue = amountInput.value.trim();

    amtValue = parseFloat(amtValue);
    if (isNaN(amtValue) || amtValue < 1) {
        amtValue = 1;
        amountInput.value = "1";
    }

    const from = encodeURIComponent(fromCurrency.value.toUpperCase());
    const to = encodeURIComponent(toCurrency.value.toUpperCase());
    const amount = encodeURIComponent(amtValue);

    const URL = `${Base_URL}?from=${from}&to=${to}&amount=${amount}`;
    let response = await fetch(URL, {method: "GET", headers:  {"Authorization": `Bearer ${API_KEY}`}})
    let data = await response.json();
    let rate = data.value;

    let formattedRate = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
    }).format(rate);

    msg.innerText = `${amtValue} ${fromCurrency.value} = ${formattedRate} ${toCurrency.value}`
})