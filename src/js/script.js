import "../sass/style.scss";

const completedCount = document.getElementById("completed-count");
const progressPercentage = document.getElementById("progress-percentage");
const progressFill = document.getElementById("progress-fill");


const dayButtons = document.querySelectorAll(".habits__day");

const addButton = document.querySelector(".add-button");
const modal = document.getElementById("habit-modal");
const closeModal = document.getElementById("close-modal");

const habitForm = document.getElementById("habit-form");
const habitTitle = document.getElementById("habit-title");
const habitDescription = document.getElementById("habit-description");

addButton.addEventListener("click", function () {
  modal.style.display = "flex";
});

closeModal.addEventListener("click", function () {
  modal.style.display = "none";
});

const habits = [
  {
    title: "Drink Water",
    description: "8 glasses per day",
    color: "red",
    days: [false, false, false, false, false, false, false],
  },
  {
    title: "Read 20 Pages",
    description: "20 of 20 pages",
    color: "orange",
    days: [false, false, false, false, false, false, false],
  },
	{
    title: "Morning Run",
    description: "Run for 20 minutes",
    color: "yellow",
    days: [false, false, false, false, false, false, false],
  },
	{
    title: "Meditate",
    description: "20 of 20 minutes",
    color: "green",
    days: [false, false, false, false, false, false, false],
  },
	{
    title: "No Sugar",
    description: "1 of 1 day",
    color: "blue",
    days: [false, false, false, false, false, false, false],
  },
	{
    title: "Journal",
    description: "1 of 1 entry",
    color: "blue-dark",
    days: [false, false, false, false, false, false, false],
  },
	{
    title: "Stretch",
    description: "10 of 10 minutes",
    color: "purple",
    days: [false, false, false, false, false, false, false],
  },
	{
    title: "Sleep by 11 PM",
    description: "Sleep every day",
    color: "violet",
    days: [false, false, false, false, false, false, false],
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
			updateProgress();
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

let selectedDay = 0;


function updateProgress() {
  let completed = 0;

  for (let i = 0; i < habits.length; i++) {
    if (habits[i].days[selectedDay]) {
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

    for (let j = 0; j < dayButtons.length; j++) {
      dayButtons[j].classList.remove("active");
    }

    dayButtons[i].classList.add("active");

    updateProgress();
  });
}

dayButtons[selectedDay].classList.add("active");

updateProgress();

habitForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const titleValue = habitTitle.value.trim();
  const descriptionValue = habitDescription.value.trim();

  if (titleValue === "") {
    return;
  }

  const newHabit = {
    title: titleValue,
    description: descriptionValue,
    color: "red",
    days: [false, false, false, false, false, false, false],
  };

  habits.push(newHabit);


	const habitIndex = habits.length - 1;

	const habit = document.createElement("article");
	habit.classList.add("habit");

	const title = document.createElement("h3");
	title.classList.add("habit__title");
	title.textContent = habits[habitIndex].title;

	const description = document.createElement("p");
	description.classList.add("habit__description");
	description.textContent = habits[habitIndex].description;

	const days = document.createElement("div");
	days.classList.add("habit__days");
	days.classList.add(`habit__days--${habits[habitIndex].color}`);

	for (let j = 0; j < habits[habitIndex].days.length; j++) {
  const day = document.createElement("label");
  day.classList.add("habit__day");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = habits[habitIndex].days[j];

  checkbox.addEventListener("change", function () {
    habits[habitIndex].days[j] = checkbox.checked;
    updateProgress();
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

habitForm.reset();
modal.style.display = "none";
updateProgress();

});




