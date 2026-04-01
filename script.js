const convertbutton = document.querySelector(".convert-button");
const currencySelect = document.querySelector(".currency-select");

function convertValues() {

    const inputCurrencyValue = document.querySelector(".input-currency").value;
    const currencyValueToConvert = document.querySelector(".carrency-value-to-convert");
    const currencyValueConverted = document.querySelector(".carrency-value");

    const dolartoday = 5.20;
    const eurotoday = 6.20;


    //Se o select estiver selecionado o valor do dolar, o valor do input vai ser dividido pelo valor do dolar hoje e formatado para o formato americano//
    if (currencySelect.value === "USD") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputCurrencyValue / dolartoday);
    }


    //Se o select estiver selecionado o valor do euro, o valor do input vai ser dividido pelo valor do euro hoje e formatado para o formato alemão//
    if (currencySelect.value === "EUR") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputCurrencyValue / eurotoday);
    }


    currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrencyValue);


}

function changeCurrency() {

    const currencyName = document.getElementById("currency-name");
    const currencyImage = document.getElementById("currency-image");


    if (currencySelect.value == "USD") {
        currencyName.innerHTML = "Dólar";
        currencyImage.src = "./estados-unidos .png";
    }

    if (currencySelect.value == "EUR") {
        currencyName.innerHTML = "Euro";
        currencyImage.src = "./euro.png";
    }
    convertValues();

}

currencySelect.addEventListener("change", changeCurrency);
convertbutton.addEventListener("click", convertValues);


