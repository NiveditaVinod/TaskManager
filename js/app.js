let tasks = loadTasks();
let currentFilter = "all";

const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const themeToggle = document.getElementById("themeToggle");

// Add Task
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = input.value.trim();
  if (text === "") return alert("Task cannot be empty!");

  tasks.push({
    id: generateId(),
    text,
    completed: false,
  });

  saveTasks(tasks);
  input.value = "";
  renderTasks(tasks, currentFilter);
});

// Toggle Task
function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task,
  );
  saveTasks(tasks);
  renderTasks(tasks, currentFilter);
}

// Delete Task
function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks(tasks);
  renderTasks(tasks, currentFilter);
}

// Edit Task
function editTask(id) {
  const task = tasks.find((t) => t.id === id);
  const newText = prompt("Edit task:", task.text);
  if (newText) {
    task.text = newText.trim();
    saveTasks(tasks);
    renderTasks(tasks, currentFilter);
  }
}

// Filters
document.querySelectorAll(".filters button").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    renderTasks(tasks, currentFilter);
  });
});

// Theme Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Initial Render
renderTasks(tasks, currentFilter);

function swapTasks(fromIndex, toIndex) {
  const temp = tasks[fromIndex];
  tasks[fromIndex] = tasks[toIndex];
  tasks[toIndex] = temp;

  saveTasks(tasks);
  renderTasks(tasks, currentFilter);
}
