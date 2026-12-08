import "../sass/style.scss";


const habits = document.getElementsByClassName("habit");

const completedCount = document.getElementById("completed-count");
const progressPercentage = document.getElementById("progress-percentage");
const progressFill = document.getElementById("progress-fill");


const todayIndex = 0;


function updateProgress() {
  let completed = 0;

  for (let i = 0; i < habits.length; i++) {
    const days = habits[i].querySelectorAll(".habit__day");
    const checkbox = days[todayIndex].querySelector("input");

    if (checkbox.checked) {
      completed++;
    }
  }

  const percentage = Math.round((completed / habits.length) * 100);

  completedCount.textContent = `${completed} of ${habits.length} done`;
  progressPercentage.textContent = `${percentage}%`;
  progressFill.style.width = `${percentage}%`;
}

for (let i = 0; i < habits.length; i++) {
  const checkboxes = habits[i].querySelectorAll("input");

  for (let j = 0; j < checkboxes.length; j++) {
    checkboxes[j].addEventListener("change", updateProgress);
  }
}

updateProgress();


