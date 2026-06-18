const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");
const modal = document.getElementById("modal");
const addTaskButton = document.getElementById("addTask");

const taskTitle = document.getElementById("taskTitle");
const taskDescription = document.getElementById("taskDescription");
const taskPriority = document.getElementById("taskPriority");
const taskDate = document.getElementById("taskDate");

const columns = document.querySelectorAll(".task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

openModal.addEventListener("click", () => {
  modal.classList.add("active");
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("active");
});

addTaskButton.addEventListener("click", () => {
  if (taskTitle.value.trim() === "") {
    alert("Digite um título para a tarefa.");
    return;
  }

  const task = {
    id: Date.now(),
    title: taskTitle.value,
    description: taskDescription.value,
    priority: taskPriority.value,
    date: taskDate.value,
    column: "todo"
  };

  tasks.push(task);
  saveTasks();
  renderTasks();

  taskTitle.value = "";
  taskDescription.value = "";
  taskPriority.value = "baixa";
  taskDate.value = "";

  modal.classList.remove("active");
});

function renderTasks() {
  columns.forEach(column => column.innerHTML = "");

  tasks.forEach(task => {
    const taskElement = document.createElement("div");
    taskElement.classList.add("task");
    taskElement.setAttribute("draggable", "true");
    taskElement.setAttribute("data-id", task.id);

    taskElement.innerHTML = `
      <h3>${task.title}</h3>
      <p>${task.description || "Sem descrição."}</p>

      <div class="task-footer">
        <span class="priority ${task.priority}">
          ${task.priority.toUpperCase()}
        </span>

        <span class="date">
          ${task.date || "Sem prazo"}
        </span>
      </div>

      <button class="delete" onclick="deleteTask(${task.id})">
        Excluir
      </button>
    `;

    taskElement.addEventListener("dragstart", () => {
      taskElement.classList.add("dragging");
    });

    taskElement.addEventListener("dragend", () => {
      taskElement.classList.remove("dragging");
    });

    document.getElementById(task.column).appendChild(taskElement);
  });
}

columns.forEach(column => {
  column.addEventListener("dragover", event => {
    event.preventDefault();

    const draggingTask = document.querySelector(".dragging");

    if (draggingTask) {
      column.appendChild(draggingTask);
    }
  });

  column.addEventListener("drop", event => {
    const draggingTask = document.querySelector(".dragging");

    if (!draggingTask) return;

    const taskId = Number(draggingTask.dataset.id);
    const newColumn = column.id;

    tasks = tasks.map(task => {
      if (task.id === taskId) {
        return {
          ...task,
          column: newColumn
        };
      }

      return task;
    });

    saveTasks();
  });
});

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

renderTasks();