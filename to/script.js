function addJob() {
  const company = document.getElementById("company").value;
  const position = document.getElementById("position").value;

  if (company === "" || position === "") {
    alert("Please fill in both fields.");
    return;
  }

  const card = document.createElement("div");
  card.className = "job-card";

  card.innerHTML = `
    <strong>${company}</strong><br>
    ${position}<br>
    <button onclick="moveJob(this, 'interview')">Interview</button>
    <button onclick="moveJob(this, 'offer')">Offer</button>
    <button onclick="moveJob(this, 'rejected')">Reject</button>
    <button onclick="deleteJob(this)">Delete</button>
  `;

  document.querySelector("#applied .job-list").appendChild(card);

  document.getElementById("company").value = "";
  document.getElementById("position").value = "";
}

function moveJob(button, status) {
  const card = button.parentElement;
  document.querySelector(`#${status} .job-list`).appendChild(card);
}

function deleteJob(button) {
  const card = button.parentElement;
  card.remove();
}