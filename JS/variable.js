// Declear variable in javasccript

// var use for ahsor
// let use for num

let studentid = 1,
  age = 18,
  payment = 1000;
var studentname = "Lim PanhaPich",
  gender = "Male",
  subject = "Web Development II";

// format studentid =1 => formatid=001
let formatid = studentid.toString().padStart(5, 0);

// format payment =1000 => currency: $1,000.00
// put $1,2000.00 => en-US
// put 1,2000.00$ => de-DE
let paymentformat = payment.toLocaleString("de-DE", {
  style: "currency",
  currency: "JPY",
});

// Output on console javascript
console.log("1. My pesonal studentid: ", formatid);
console.log("2. My fullname is :" + studentname);
console.log("3. The gender :", gender);
console.log("4. I'm :", age, "Year Old.");
console.log("5. I am study with subject :", subject);
console.log("6. I will booking payment with : ", paymentformat);
// Output alert message on form HTML

alert(
  "1. My personal studentid : " +
    formatid +
    "\n" +
    "2. My Fullname is : " +
    studentname +
    "\n" +
    "3. The Gender : " +
    gender +
    "\n" +
    "4. I'm :" +
    age +
    "years old" +
    "\n" +
    "5. I'm studey with subject :" +
    subject +
    "\n" +
    "6. I will booking payment with :" +
    paymentformat
);
