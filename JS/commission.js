var btncalculate = document.getElementById("calculate-btn");
var salaryInput = document.getElementById("salary");
var commissionInput = document.getElementById("commission");
var spanTotal = document.getElementById("total");
var toggle = document.getElementById("toggle");
var toggleper = document.getElementById("toggleper");
// format currency USDdollar
var USDdollar = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
// create function calculatesalary
function calculatesalary() {
  var salary = salaryInput.value;
  var commission = commissionInput.value;
  var totalsalary = salary * (1 + commission / 100);
  spanTotal.innerText = USDdollar.format(totalsalary);
}
// create changeIcon
function changeIcon() {
  if (salaryInput.type == "number") {
    salaryInput.type = "Password";
    toggle.classList.remove("fa-dollar-sign");
    toggle.classList.add("fa-money-bill");
    toggle.style.color = "blue";
    if (commissionInput.type == "number") {
      commissionInput.type = "Password";
      toggleper.classList.remove("fa-percent");
      toggleper.classList.add("fa-closed-captioning");
      toggleper.style.color = "blue";
    }
    if (spanTotal > 0 ){
         
    
    }
  } else {
    salaryInput.type = "number";
    toggle.classList.remove("fa-money-bill");
    toggle.classList.add("fa-dollar-sign");
    toggle.style.color = "green";

    // commission

    commissionInput.type = "number";
    toggleper.classList.remove("fa-closed-captioning");
    toggleper.classList.add("fa-percent");
    toggleper.style.color = "green";

    
  }
}

// create event  or action on button get id
btncalculate.addEventListener("click", calculatesalary);

// create even or action on icon toggle
toggle.addEventListener("click", changeIcon);
toggleper.addEventListener("click", changeIcon);
