const API_URL = "http://localhost:5000/attendance";

document.getElementById("attendanceForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const status = document.getElementById("status").value;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, status })
  });

  document.getElementById("name").value = "";
  loadAttendance();
});

async function loadAttendance() {
  const res = await fetch(API_URL);
  const data = await res.json();

  const records = document.getElementById("records");
  records.innerHTML = "";
  data.forEach(entry => {
    const row = `<tr>
      <td>${entry.name}</td>
      <td>${entry.status}</td>
      <td>${entry.date}</td>
    </tr>`;
    records.innerHTML += row;
  });
}

loadAttendance();
