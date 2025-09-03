const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

// Add task when Enter key is pressed
taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return alert("Please enter a task!");

  const li = createTaskElement(taskText);
  taskList.appendChild(li);

  saveTasks();
  taskInput.value = "";
}

function createTaskElement(text, done = false) {
  const li = document.createElement("li");
  if (done) li.classList.add("done");
  li.innerHTML = `
        <span>${text}</span>
        <div class="actions">
          ${!done ? '<button class="mark">Done</button>' : ''}
          <button class="delete">Delete</button>
        </div>
      `;

  if (!done) {
    li.querySelector(".mark").addEventListener("click", () => {
      li.classList.add("done");
      li.querySelector(".mark").remove(); // Done होने पर बटन हट जाएगा
      saveTasks();
    });
  }

  li.querySelector(".delete").addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  return li;
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").textContent,
      done: li.classList.contains("done")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach(task => {
    const li = createTaskElement(task.text, task.done);
    taskList.appendChild(li);
  });
}