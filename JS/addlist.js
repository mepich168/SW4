function addSubject() {
  var subject = document.getElementById("subject").value;
  if (subject == "") {
    alert("Please input your subject!");
    return;
  } else {
    var li = document.createElement("li");
    li.textContent = subject;
    document.getElementById("listsubject").appendChild(li);
    document.getElementById("subject").value = "";
  }
}
