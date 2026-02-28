function getpayment(event){
    var payment = prompt("Please input ypur payment");
    // validation input payment (-)
    if (payment <=0){
        alert ("Invalid payment input!");
        return;
    }

      var currency = Number(payment).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
    var noDollar = currency.replace("$", "");
  
  var addcurrency = noDollar + "$";
  
  Inputpayment.value = addcurrency;
   alert("Your payment is : " + addcurrency);
}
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