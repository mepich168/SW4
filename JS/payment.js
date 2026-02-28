// Name : Lim PanhaPich(SW4)
function getPayment() {
  var payment = document.getElementById("payment").value;
  //   format payment => currency
  var currency = Number(payment).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
  if (payment === "") {
    alert("Please input payment!");
  } else {
    alert("You are get payment with: " + currency);
  }
}
