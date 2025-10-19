// Mission Request Modal
const modal = document.getElementById("formModal");
const missionSelect = document.getElementById("missionSelect");

// Open modal when a mission is clicked
document.querySelectorAll(".mission").forEach((mission) => {
  mission.addEventListener("click", () => {
    const selected = mission.getAttribute("data-mission");
    if (selected) missionSelect.value = selected;
    modal.classList.add("open");
  });
});

// Close modal
document.getElementById("closeForm").addEventListener("click", () => {
  modal.classList.remove("open");
});
document.getElementById("cancelForm").addEventListener("click", () => {
  modal.classList.remove("open");
});

// Submit mission form
document.getElementById("missionForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const mission = missionSelect.value;
  const target = document.getElementById("target").value;
  const timeframe = document.getElementById("timeframe").value;
  alert(
    `Mock submission:\nEmail: ${email}\nMission: ${mission}\nTarget: ${target}\nTimeframe: ${timeframe}`
  );
  modal.classList.remove("open");
  document.getElementById("missionForm").reset();
});

// FAQ / Contact Form
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("contactName").value;
  const email = document.getElementById("contactEmail").value;
  alert(`Mock submission:\nName: ${name}\nEmail: ${email}`);
  document.getElementById("contactForm").reset();
});
