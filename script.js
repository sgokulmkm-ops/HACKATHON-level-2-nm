let activities = [
  { id: 1, name: "🎯 Task 1", completed: false },
  { id: 2, name: "📚 Task 2", completed: false },
  { id: 3, name: "💻 Task 3", completed: false }
];

const list = document.getElementById("activityList");
const progress = document.getElementById("progress");

/* Render UI */
function render() {
  list.innerHTML = "";
  let completedCount = 0;

  activities.forEach((activity, index) => {
    const li = document.createElement("li");

    if (activity.completed) {
      li.classList.add("completed");
      completedCount++;
    }

    li.innerHTML = `
      <span>${activity.name}</span>
      <div>
        <button class="done-btn" onclick="markDone(${index})">
          ${activity.completed ? "✔ Done" : "Mark"}
        </button>
        <button class="delete-btn" onclick="deleteTask(${index})">✖</button>
      </div>
    `;

    list.appendChild(li);
  });

  progress.textContent = `${completedCount} / ${activities.length} Completed 🎉`;

  if (completedCount === activities.length && activities.length > 0) {
    progress.textContent += " - All tasks finished! 🚀";
  }
}

/* Mark Done */
function markDone(index) {
  activities[index].completed = true;
  render();
}

/* Delete Task */
function deleteTask(index) {
  activities.splice(index, 1);
  render();
}

/* Add Task */
function addTask() {
  const input = document.getElementById("taskInput");
  const value = input.value.trim();

  if (value === "") return;

  activities.push({
    id: Date.now(),
    name: "🆕 " + value,
    completed: false
  });

  input.value = "";
  render();
}

render();