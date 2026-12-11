let records = JSON.parse(localStorage.getItem("gradewise") || "[]");
let subjectCount = 0,
  uniCount = 0;
function toggleMenu() {
  document.getElementById("sidebar").classList.toggle("open");
}
function showPage(id, el) {
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.remove("active"));
  document.getElementById("page-" + id).classList.add("active");
  document
    .querySelectorAll(".nav")
    .forEach((n) => n.classList.remove("active"));
  if (el) el.classList.add("active");
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo(0, 0);
  if (id === "saved") renderSaved();
  updateCounts();
}
function toggleMode() {
  document.body.classList.toggle("dark");
  document
    .querySelectorAll(".modeBtn")
    .forEach(
      (b) =>
        (b.innerText = document.body.classList.contains("dark")
          ? "☀️ Light Mode"
          : "🌙 Dark Mode"),
    );
}
function addSubject() {
  subjectCount++;
  let div = document.createElement("div");
  div.innerHTML = `<input class="subName" placeholder="Subject ${subjectCount}" style="margin-top:10px"><div class="subRow"><input class="subObt" type="number" placeholder="Obtained Marks"><input class="subTotal" type="number" placeholder="Total Marks"><button class="x" onclick="this.parentElement.parentElement.remove()">×</button></div>`;
  document.getElementById("subjects").appendChild(div);
}
function getGrade(p) {
  if (p >= 90) return "A+";
  if (p >= 80) return "A";
  if (p >= 70) return "B";
  if (p >= 60) return "C";
  if (p >= 50) return "D";
  return "F";
}
function calculateMarks() {
  let name = document.getElementById("sName").value || "Student";
  let roll = document.getElementById("sRoll").value || "-";
  let cls = document.getElementById("sClass").value || "-";
  let passMark = Number(document.getElementById("sPass").value || 40);
  let names = [...document.querySelectorAll(".subName")],
    obts = [...document.querySelectorAll(".subObt")],
    totals = [...document.querySelectorAll(".subTotal")];
  if (names.length === 0) {
    alert("Please add at least 1 subject");
    return;
  }
  let totalObt = 0,
    totalMax = 0,
    allPass = true,
    rows = "";
  for (let i = 0; i < names.length; i++) {
    let o = Number(obts[i].value),
      t = Number(totals[i].value);
    if (!names[i].value || isNaN(o) || isNaN(t) || t <= 0 || o < 0 || o > t) {
      alert("Please enter valid marks");
      return;
    }
    totalObt += o;
    totalMax += t;
    if (o < passMark) allPass = false;
    rows += `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #eee"><span>${names[i].value}</span><b>${o} / ${t}</b></div>`;
  }
  let perc = (totalObt / totalMax) * 100;
  let grade = getGrade(perc);
  let status = perc >= 50 && allPass ? "PASS" : "FAIL";
  let box = document.getElementById("schoolResult");
  box.classList.add("show");
  box.innerHTML = `<p class="small">RESULT CARD</p><h3>${name}</h3><p style="color:#64748b;font-size:13px">${cls} • Roll: ${roll}</p><div class="bigGrade">${grade}</div><b style="color:${status === "PASS" ? "green" : "red"}">${status}</b>${rows}<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px"><div><small>Total</small><b>${totalObt} / ${totalMax}</b></div><div><small>Percentage</small><b>${perc.toFixed(2)}%</b></div></div><button class="calcBtn" onclick="saveRecord('School','${name}','${roll}','${grade} • ${perc.toFixed(2)}% • ${status}')">💾 Save Record</button>`;
  box.scrollIntoView({ behavior: "smooth" });
}
function resetSchool() {
  document.getElementById("subjects").innerHTML = "";
  subjectCount = 0;
  addSubject();
  addSubject();
  addSubject();
  document.getElementById("schoolResult").classList.remove("show");
}
function addUniSubject() {
  uniCount++;
  let div = document.createElement("div");
  div.innerHTML = `<input class="uniName" placeholder="Subject ${uniCount}" style="margin-top:10px"><div class="subRow"><input class="uniObt" type="number" placeholder="Obtained Marks"><input class="uniCred" type="number" placeholder="Credits"><button class="x" onclick="this.parentElement.parentElement.remove()">×</button></div>`;
  document.getElementById("uniSubjects").appendChild(div);
}
function gradePoint(m) {
  if (m >= 90) return 4.0;
  if (m >= 85) return 4.0;
  if (m >= 80) return 3.5;
  if (m >= 75) return 3.0;
  if (m >= 70) return 2.5;
  if (m >= 65) return 2.0;
  if (m >= 50) return 1.0;
  return 0.0;
}
function calculateGPA() {
  let name = document.getElementById("uName").value || "Student";
  let roll = document.getElementById("uRoll").value || "-";
  let names = [...document.querySelectorAll(".uniName")],
    obts = [...document.querySelectorAll(".uniObt")],
    creds = [...document.querySelectorAll(".uniCred")];
  let totalPoints = 0,
    totalCred = 0;
  for (let i = 0; i < names.length; i++) {
    let m = Number(obts[i].value),
      c = Number(creds[i].value);
    if (!names[i].value || isNaN(m) || isNaN(c) || c <= 0) {
      alert("Enter valid marks & credits");
      return;
    }
    totalPoints += gradePoint(m) * c;
    totalCred += c;
  }
  let gpa = (totalPoints / totalCred).toFixed(2);
  let box = document.getElementById("uniResult");
  box.classList.add("show");
  box.innerHTML = `<p class="small">GPA RESULT</p><h3>${name}</h3><p>${document.getElementById("uSem").value || ""} • Roll: ${roll}</p><div class="bigGrade">${gpa} / 4.00</div><p>Total Credits: ${totalCred}</p><button class="calcBtn" onclick="saveRecord('University','${name}','${roll}','GPA ${gpa}')">💾 Save Record</button>`;
}
function resetUni() {
  document.getElementById("uniSubjects").innerHTML = "";
  uniCount = 0;
  addUniSubject();
  addUniSubject();
  document.getElementById("uniResult").classList.remove("show");
}
function saveRecord(module, name, roll, result) {
  records.push({ module, name, roll, result });
  localStorage.setItem("gradewise", JSON.stringify(records));
  updateCounts();
  alert("Record Saved! ✅");
  showPage("saved");
}
function renderSaved() {
  let q = (document.getElementById("search")?.value || "").toLowerCase();
  let list = document.getElementById("savedList");
  let filtered = records.filter((r) =>
    (r.name + " " + r.roll).toLowerCase().includes(q),
  );
  if (filtered.length === 0) {
    list.innerHTML =
      '<p style="text-align:center;padding:20px;color:#94a3b8">No records saved yet.</p>';
    return;
  }
  list.innerHTML = filtered
    .map(
      (r, i) =>
        `<div style="display:flex;justify-content:space-between;padding:12px;border-bottom:1px solid #eee"><div><b>${r.name}</b><br><small>${r.roll} • ${r.module} • ${r.result}</small></div><button onclick="deleteRecord(${i})" style="border:none;background:none;cursor:pointer">🗑️</button></div>`,
    )
    .join("");
}
function deleteRecord(i) {
  records.splice(i, 1);
  localStorage.setItem("gradewise", JSON.stringify(records));
  renderSaved();
  updateCounts();
}
function clearAll() {
  records = [];
  localStorage.removeItem("gradewise");
  renderSaved();
  updateCounts();
}
function updateCounts() {
  document.getElementById("countAll").innerText = records.length;
  document.getElementById("countSchool").innerText = records.filter(
    (r) => r.module === "School",
  ).length;
  document.getElementById("countUni").innerText = records.filter(
    (r) => r.module === "University",
  ).length;
}
resetSchool();
resetUni();
updateCounts();
