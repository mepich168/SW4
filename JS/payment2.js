function getpayment(event) {
  event.preventDefault();

  var Inputpayment = document.getElementById("Payment");

  var payment = prompt("Please input payment");

  var currency = Number(payment).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
  var noDollar = currency.replace("$", "");

  var addcurrency = noDollar + "$";

  Inputpayment.value = addcurrency;

  var inputBox = document.getElementById("Payment");
  // reset default border to white color
  inputBox.style.border = "2px solid #ccc";

  //  validation input payment
  if (payment <= 0) {
    alert("Invalid payment input!");
    inputBox.style.border = "2px solid Red";
    return;
  }
  // If payment input not number(can letter or symbol)
  else if (isNaN(payment)) {
    alert("Input payment only number!");
    inputBox.style.border = "2px solid Red";
    return;
  }
  alert("Your payment is : " + addcurrency);
}
// const open = document.getElementById('open');
function ToggleIcon() {
  var Inputpayment = document.getElementById("Payment");
  var open = document.getElementById("open");
  if (Inputpayment.type == "text") {
    Inputpayment.type = "Password";
    open.classList.remove("fa-eye");
    open.classList.add("fa-eye-slash");
    open.style.color = "blue";
  } else {
    Inputpayment.type = "text";
    open.classList.remove("fa-eye-slash");
    open.classList.add("fa-eye");
    open.style.color = "green";
  }
}
function actionbutton() {
  var container = document.getElementById("container");
  var button = document.getElementById("btn-Show");
  if (container.classList.toggle("Show")) {
    button.value = "Close";
    button.style.backgroundColor = "red";
  } else {
    button.value = "Open";
    button.style.backgroundColor = "green";
    
  }
}
