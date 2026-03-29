const API = "https://your-app.onrender.com";

document.getElementById("supportForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    problem: document.getElementById("problem").value,
    location: document.getElementById("location").value
  };

  const res = await fetch(API + "/api/support", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  });

  const result = await res.json();

  document.getElementById("response").innerText =
    "✅ " + result.message;

  document.getElementById("supportForm").reset();
});

function askAI() {
  const q = document.getElementById("question").value.toLowerCase();
  let reply = "⚠️ Please consult a doctor for accurate advice.";

  if (q.includes("fever")) {
    reply = "🌡️ Stay hydrated, take rest, and monitor temperature.";
  } else if (q.includes("cold")) {
    reply = "🤧 Take steam inhalation and drink warm fluids.";
  } else if (q.includes("headache")) {
    reply = "💊 Take rest and avoid screen exposure.";
  }

  document.getElementById("aiResponse").innerText = reply;
}