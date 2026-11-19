// app.js: connects the web page to the maths in calc.js.
// Flow: you click "Check" -> readInputs() -> calc.js functions -> showResult()

function readInputs() {
  const attended = Number(document.getElementById("attended").value);
  const total = Number(document.getElementById("total").value);
  return { attended, total };
}

function showResult(attended, total) {
  const percent = BunkMeter.attendancePercent(attended, total);
  const eligible = BunkMeter.isEligible(percent);

  document.getElementById("percent").textContent = BunkMeter.formatPercent(percent);

  const status = document.getElementById("status");
  status.textContent = eligible ? "✅ Eligible for the exam" : "❌ Not eligible for the exam";
  status.className = eligible ? "status good" : "status bad";

  const advice = document.getElementById("advice");
  if (eligible) {
    const skips = BunkMeter.classesYouCanBunk(attended, total);
    advice.textContent = "You can skip " + skips + " more class(es) and still be safe.";
  } else {
    const needed = BunkMeter.classesYouMustAttend(attended, total);
    advice.textContent = "Attend the next " + needed + " class(es) in a row to reach 75%.";
  }

  document.getElementById("result").hidden = false;
}

document.getElementById("check").addEventListener("click", function () {
  const { attended, total } = readInputs();
  showResult(attended, total);
});
