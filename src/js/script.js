import "../sass/style.scss";

// Get HTML elements
/* const habits = document.getElementsByClassName("habit"); */

const completedCount = document.getElementById("completed-count");
const progressPercentage = document.getElementById("progress-percentage");
const progressFill = document.getElementById("progress-fill");

const dayButtons = document.querySelectorAll(".habits__day");

const habits = [
  {
    title: "Drink Water",
    description: "8 glasses per day",
    color: "red",
    days: [true, false, true, false, false, false, false],
  },
  {
    title: "Read 20 Pages",
    description: "20 of 20 pages",
    color: "orange",
    days: [true, true, false, false, false, false, false],
  },
	{
    title: "Morning Run",
    description: "Run for 20 minutes",
    color: "yellow",
    days: [true, true, false, false, false, false, false],
  },
	{
    title: "Meditate",
    description: "20 of 20 minutes",
    color: "green",
    days: [true, true, false, false, false, false, false],
  },
	{
    title: "No Sugar",
    description: "1 of 1 day",
    color: "blue",
    days: [true, true, false, false, false, false, false],
  },
	{
    title: "Journal",
    description: "1 of 1 entry",
    color: "blue-dark",
    days: [true, true, false, false, false, false, false],
  },
	{
    title: "Stretch",
    description: "10 of 10 minutes",
    color: "purple",
    days: [true, true, false, false, false, false, false],
  },
	{
    title: "Sleep by 11 PM",
    description: "Sleep every day",
    color: "violet",
    days: [true, true, false, false, false, false, false],
  },
];

const habitsList = document.getElementById("habits-list");

for (let i = 0; i < habits.length; i++) {
  const habit = document.createElement("article");
  habit.classList.add("habit");

  const title = document.createElement("h3");
  title.classList.add("habit__title");
  title.textContent = habits[i].title;

  const description = document.createElement("p");
  description.classList.add("habit__description");
  description.textContent = habits[i].description;

  const days = document.createElement("div");
  days.classList.add("habit__days");
  days.classList.add(`habit__days--${habits[i].color}`);

  for (let j = 0; j < habits[i].days.length; j++) {
    const day = document.createElement("label");
    day.classList.add("habit__day");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = habits[i].days[j];

		checkbox.addEventListener("change", function () {
  	habits[i].days[j] = checkbox.checked;
		});

    const span = document.createElement("span");

    day.appendChild(checkbox);
    day.appendChild(span);

    days.appendChild(day);
  }

  habit.appendChild(title);
  habit.appendChild(description);
  habit.appendChild(days);

  habitsList.appendChild(habit);
}

/* for (let i = 0; i < habits.length; i++) {
  const habit = document.createElement("article");
	habit.classList.add("habit");

	const days = document.createElement("div");

	days.classList.add("habit__days");
	days.classList.add(`habit__days--${habits[i].color}`);

  const title = document.createElement("h3");

  title.classList.add("habit__title");
  title.textContent = habits[i].title;

  const description = document.createElement("p");

  description.classList.add("habit__description");
  description.textContent = habits[i].description;

  habit.appendChild(title);
  habit.appendChild(description);
	habit.appendChild(days);

  habitsList.appendChild(habit);
} */

let selectedDay = 0;


/* function updateProgress() {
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
} */

/* 	for (let i = 0; i < dayButtons.length; i++) {
		dayButtons[i].addEventListener("click", function () {
			selectedDay = i;

			for (let j = 0; j < dayButtons.length; j++) {
      dayButtons[j].classList.remove("active");
    }

    dayButtons[i].classList.add("active");
			updateProgress();
		});
	} */

/* 	for (let i = 0; i < habits.length; i++) {
		const checkboxes = habits[i].querySelectorAll("input");

		for (let j = 0; j < checkboxes.length; j++) {
			checkboxes[j].addEventListener("change", updateProgress);
		}
	} */

/* updateProgress();
 */


