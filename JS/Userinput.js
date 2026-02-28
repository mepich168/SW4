// create variable to user input
var studentid = prompt("1. Enter your studentid :");
var studentname = prompt("2. Enter your fullname :");
var gender = prompt("3. Enter your gender :");
var subject = prompt("4. Enter your subject :");
var payment = prompt("5. Enter your payment :");
// format studentid : user input 1 => 0001
var formatid = studentid.toString().padStart(4, 0);
// format payment => currency $1,200.00
var currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
// 1. Output result on console HTML
console.log("1. My personal id is : " + formatid);
console.log("2. My fullname is : " + studentname);
console.log("3. The gender : " + gender);
console.log("4.  I am study with subject : " + subject);
console.log("5. I will booking payment with : " + currency.format(payment));
// 2. Output result on HTML Form
document.writeln("1. My personal id is : " + formatid + "<br>");
document.writeln("2. My fullname is : " + studentname + "<br>");
document.writeln("3. The gender : " + gender + "<br>");
document.writeln("4. I am study with subject : " + subject + "<br>");
document.writeln(
  "5. I will booking payment with : " + currency.format(payment)
);
// 3. Output result on alert message
alert(
  "1. My personal id is :" +
    formatid +
    "\n" +
    "2. My fullname is : " +
    studentname +
    "\n" +
    "3. The gender : " +
    gender +
    "\n" +
    "4. I am study with subject : " +
    subject +
    "\n" +
    "5. I will booking payment with : " +
    currency.format(payment)
);
