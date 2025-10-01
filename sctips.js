const expiry = document.getElementById("expity-input");
const cardNumber = document.getElementById("card-number");

expiry.addEventListener("input", () => {
  let value = expiry.value.replace("/", "");
  if (value.length > 2) {
    value = value.slice(0, 2) + "/" + value.slice(2, 4);
  }

  expiry.value = value;
});

cardNumber.addEventListener("input", () => {
  let value = cardNumber.value.split("-").join('');

  let format = "";
  for (let i = 0; i < value.length; i++) {
    if (i > 0 && i % 4 === 0) {
      format += "-";
    }
    format += value[i];
  }
  cardNumber.value = format;
});
