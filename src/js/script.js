import "../sass/style.scss";

// Get HTML elements
const habits = document.getElementsByClassName("habit");

const completedCount = document.getElementById("completed-count");
const progressPercentage = document.getElementById("progress-percentage");
const progressFill = document.getElementById("progress-fill");

const dayButtons = document.querySelectorAll(".habits__day");

// Selected day: Monday = 0
let selectedDay = 0;

// Update progress
function updateProgress() {
  let completed = 0;

  for (let i = 0; i < habits.length; i++) {
    const days = habits[i].querySelectorAll(".habit__day");
    const checkbox = days[selectedDay].querySelector("input");

    if (checkbox.checked) {
      completed++;
    }
  }

	const percentage = Math.round((completed / habits.length) * 100);

  completedCount.textContent = `${completed} of ${habits.length} done`;
  progressPercentage.textContent = `${percentage}%`;
  progressFill.style.width = `${percentage}%`;
}

	for (let i = 0; i < dayButtons.length; i++) {
		dayButtons[i].addEventListener("click", function () {
			selectedDay = i;
			updateProgress();
		});
	}

	for (let i = 0; i < habits.length; i++) {
		const checkboxes = habits[i].querySelectorAll("input");

		for (let j = 0; j < checkboxes.length; j++) {
			checkboxes[j].addEventListener("change", updateProgress);
		}
	}

updateProgress();



