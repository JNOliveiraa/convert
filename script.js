const USD = 4.87;
const EUR = 5.32;
const GBP = 6.08;

const amount = document.getElementById("amount");
const form = document.querySelector("form");
const currency = document.getElementById("currency");
const footer = document.querySelector("main footer");
const description = document.getElementById("description");
const result = document.getElementById("result");

amount.addEventListener("input", () => {

  const hasCharacteresRegex = /\D+/g
  amount.value = amount.value.replace(hasCharacteresRegex, "");
});


form.onsubmit = (event) => {
  event.preventDefault();

  console.log(currency.value); 
  
  switch (currency.value){
    case "USD": 
    convertCurrency (amount.value, USD, "US$");
    break
    case "EUR": 
    convertCurrency (amount.value, EUR, "€");
    break
    case "GBP": 
    convertCurrency (amount.value, GBP, "£");
    break
    
  }
}
  
function convertCurrency (amount, price, symbol){

  try {

    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`

    let total = amount * price

    if (isNaN(total)) {
      return alert ("Por favor, digite o valor corretamente para converter")
    }

    total = String(amount * price) .replace(".", ",");

    result.textContent = ` R$ ${total}`

    footer.classList.add("show-result");

  } catch (error){
    console.log(error);
   // footer.classList.remove("show-result")
    console.log("não foi possivel converter. Tente novamente mais tarde.");
  }

}

function formatCurrencyBRL (value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency", 
    currency: "BRL",
  })
}