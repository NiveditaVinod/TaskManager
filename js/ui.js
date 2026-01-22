function renderTasks(tasks, filter) {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task ${task.completed ? "completed" : ""}`;
    li.draggable = true;
    li.dataset.index = index;

    li.innerHTML = `
            <span ondblclick="editTask(${task.id})">${task.text}</span>
            <div>
                <input type="checkbox" ${task.completed ? "checked" : ""} 
                       onchange="toggleTask(${task.id})">
                <button onclick="deleteTask(${task.id})">❌</button>
            </div>
        `;

    addDragEvents(li);
    taskList.appendChild(li);
  });

  updateStats(tasks);
}
let dragStartIndex;

function addDragEvents(item) {
  item.addEventListener("dragstart", dragStart);
  item.addEventListener("dragover", dragOver);
  item.addEventListener("drop", drop);
}

function dragStart() {
  dragStartIndex = +this.dataset.index;
}

function dragOver(e) {
  e.preventDefault();
}

function drop() {
  const dragEndIndex = +this.dataset.index;
  swapTasks(dragStartIndex, dragEndIndex);
}
