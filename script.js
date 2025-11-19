// DOM Elements
const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priorityInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const taskList = document.getElementById("taskList");

// Load existing tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// -------------------------
// UPDATE STATS
// -------------------------
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    document.getElementById("totalTasks").innerText = "Total: " + total;
    document.getElementById("completedTasks").innerText = "Completed: " + completed;
    document.getElementById("pendingTasks").innerText = "Pending: " + pending;
}

// -------------------------
// DISPLAY TASKS
// -------------------------
function displayTasks() {
    taskList.innerHTML = "";

    // Filter tasks by search
    let filtered = tasks.filter(task =>
        task.text.toLowerCase().includes(searchInput.value.toLowerCase())
    );

    // Sort by priority
    if (sortSelect.value !== "none") {
        filtered = filtered.filter(task => task.priority === sortSelect.value);
    }

    filtered.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = `task-item ${task.priority.toLowerCase()} ${task.completed ? "completed" : ""}`;

        li.innerHTML = `
            <span>${task.text}</span>
            <div class="task-buttons">
                <button class="complete-btn" onclick="toggleComplete(${index})">✔</button>
                <button class="edit-btn" onclick="editTask(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateStats();
}

// -------------------------
// ADD TASK
// -------------------------
function addTask() {
    const text = taskInput.value.trim();
    const priority = priorityInput.value;

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: text,
        priority: priority,
        completed: false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";
    displayTasks();
}

// -------------------------
// DELETE TASK
// -------------------------
function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// -------------------------
// EDIT TASK
// -------------------------
function editTask(index) {
    const newText = prompt("Edit your task:", tasks[index].text);

    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        localStorage.setItem("tasks", JSON.stringify(tasks));
        displayTasks();
    }
}

// -------------------------
// MARK COMPLETE
// -------------------------
function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// -------------------------
// EVENT LISTENERS
// -------------------------
addTaskBtn.addEventListener("click", addTask);
searchInput.addEventListener("input", displayTasks);
sortSelect.addEventListener("change", displayTasks);

// -------------------------
// INITIAL LOAD
// -------------------------
displayTasks();
