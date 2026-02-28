function addSubject() {
  var subject = document.getElementById("subject").value.trim();
  var listsubject = document.getElementById("subject");
  if (subject == "") {
    alert("Please input your subject😘😘!");
    return;
  } else {
    // validation duplicate value
    if (isDuplicate(subject)) {
      alert("The value subject has already exits😒😒!");
      listsubject.focus();
      listsubject.value = "";
      return;
    }
    var li = document.createElement("li");
    // li.textContent = subject;
    li.className = "list-item";
    var span = document.createElement("span");
    span.textContent = subject;
    span.className = "subject-text";
    var editbtn = document.createElement("button");
    editbtn.textContent = "Edit";
    editbtn.className = "editbtn";
    editbtn.onclick = function () {
      var newSubject = prompt("Edit Subject: ", span.textContent);
      if (newSubject != null && newSubject != "") {
        if (isDuplicate(newSubject)) {
          alert("The value subject has already exits😒😒!");
          listsubject.focus();
          listsubject.value = "";
          return;
        }
        span.textContent = newSubject;
      }
    };

    // create element  btn delete

    var deletebtn = document.createElement("button");
    deletebtn.className = "deletebtn";
    deletebtn.textContent = "Delete";
    deletebtn.onclick = function () {
      if (confirm("Are you sure do you want to delete this subject🤷🤷?")) {
        li.remove();
      }
    };

    li.appendChild(span);
    li.appendChild(editbtn);
    li.appendChild(deletebtn);

    document.getElementById("listsubject").appendChild(li);
    document.getElementById("subject").value = "";
  }
}

function isDuplicate(value) {
  var subjects = document.querySelectorAll("#listsubject .subject-text");

  for (var i = 0; i < subjects.length; i++) {
    if (subjects[i].textContent.toLowerCase() === value.toLowerCase()) {
      return true;
    }
  }
  return false;
}
