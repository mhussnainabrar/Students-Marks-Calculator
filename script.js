function getGrade(percentage) {
  if (percentage >= 80) return "A+";
  else if (percentage >= 70) return "A";
  else if (percentage >= 60) return "B";
  else if (percentage >= 50) return "C";
  else if (percentage >= 40) return "D";
  else if (percentage >= 33) return "E";
  else return "F";
}
function getStatus(percentage) {
  if (percentage >= 33) return "PASS ✅";
  else return "FAIL ❌";
}
function getSubjectStatus(marks) {
  if (marks >= 33) return "Pass";
  else return "Fail";
}

// --- HISTORY FUNCTIONS (localStorage) ---
function getHistory() {
  let data = localStorage.getItem("studentsHistory");
  if (data) return JSON.parse(data);
  else return [];
}
function saveToHistory(student) {
  let history = getHistory();
  history.unshift(student); // naya record sab se upar
  localStorage.setItem("studentsHistory", JSON.stringify(history));
  showHistory();
}
function showHistory() {
  let history = getHistory();
  let table = document.getElementById("historyTable");
  let noHistory = document.getElementById("noHistory");
  if (history.length === 0) {
    table.innerHTML = "";
    noHistory.style.display = "block";
    return;
  }
  noHistory.style.display = "none";
  let html = "";
  history.forEach((s, index) => {
    html += `<tr><td>${s.name}</td><td>${s.total} / 500</td><td>${s.percentage}%</td><td>${s.grade}</td><td>${s.status}</td><td><button class="btn-del" onclick="deleteOne(${index})">Delete</button></td></tr>`;
  });
  table.innerHTML = html;
}
function deleteOne(index) {
  let history = getHistory();
  history.splice(index, 1);
  localStorage.setItem("studentsHistory", JSON.stringify(history));
  showHistory();
}
function clearHistory() {
  if (confirm("Kya aap saara history delete karna chahte hain?")) {
    localStorage.removeItem("studentsHistory");
    showHistory();
  }
}
// Page khulte hi history dikhao
showHistory();

function calculateResult() {
  let name = document.getElementById("studentName").value.trim();
  let urdu = Number(document.getElementById("urdu").value);
  let math = Number(document.getElementById("math").value);
  let science = Number(document.getElementById("science").value);
  let computer = Number(document.getElementById("computer").value);
  let islamiat = Number(document.getElementById("islamiat").value);
  let errorMsg = document.getElementById("errorMsg");

  if (name === "") {
    errorMsg.innerText = "Please Enter Student Name!";
    return;
  }
  if (
    document.getElementById("urdu").value === "" ||
    document.getElementById("math").value === "" ||
    document.getElementById("science").value === "" ||
    document.getElementById("computer").value === "" ||
    document.getElementById("islamiat").value === ""
  ) {
    errorMsg.innerText = "Please Enter All Subjects Marks!";
    return;
  }
  if (
    urdu < 0 ||
    urdu > 100 ||
    math < 0 ||
    math > 100 ||
    science < 0 ||
    science > 100 ||
    computer < 0 ||
    computer > 100 ||
    islamiat < 0 ||
    islamiat > 100
  ) {
    errorMsg.innerText = "Marks must be between 0 and 100!";
    return;
  }
  errorMsg.innerText = "";

  let total = urdu + math + science + computer + islamiat;
  let percentage = (total / 500) * 100;
  let grade = getGrade(percentage);
  let status = getStatus(percentage);

  document.getElementById("resultBox").style.display = "block";
  document.getElementById("resultName").innerText = "Result Card - " + name;
  document.getElementById("totalMarks").innerText = total + " / 500";
  document.getElementById("percentage").innerText = percentage.toFixed(2) + "%";
  document.getElementById("grade").innerText = grade;
  document.getElementById("status").innerText = status;
  document.getElementById("progressBar").style.width = percentage + "%";

  let subjects = [
    { name: "Urdu", marks: urdu },
    { name: "Mathematics", marks: math },
    { name: "Science", marks: science },
    { name: "Computer Science", marks: computer },
    { name: "Islamiat", marks: islamiat },
  ];
  let tableHTML = "";
  subjects.forEach((sub) => {
    tableHTML += `<tr><td>${sub.name}</td><td>${sub.marks} / 100</td><td>${getSubjectStatus(sub.marks)}</td></tr>`;
  });
  document.getElementById("subjectTable").innerHTML = tableHTML;

  // History me save karo
  saveToHistory({
    name: name,
    total: total,
    percentage: percentage.toFixed(2),
    grade: grade,
    status: status,
  });
}

function resetForm() {
  document.getElementById("studentName").value = "";
  document.getElementById("urdu").value = "";
  document.getElementById("math").value = "";
  document.getElementById("science").value = "";
  document.getElementById("computer").value = "";
  document.getElementById("islamiat").value = "";
  document.getElementById("resultBox").style.display = "none";
  document.getElementById("errorMsg").innerText = "";
}
