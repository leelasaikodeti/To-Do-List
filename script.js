// ================================
// DOM Elements
// ================================

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const searchInput = document.getElementById("searchInput");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const remainingTasks = document.getElementById("remainingTasks");

const emptyState = document.getElementById("emptyState");

const filterButtons = document.querySelectorAll(".filter-btn");

const clearCompleted = document.getElementById("clearCompleted");

const themeBtn = document.getElementById("themeBtn");

const currentDate = document.getElementById("currentDate");

// ================================
// Variables
// ================================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// ================================
// Current Date
// ================================

const today = new Date();

currentDate.innerText = today.toDateString();

// ================================
// Save Tasks
// ================================

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ================================
// Update Counters
// ================================

function updateCounters() {

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    totalTasks.innerText = total;

    completedTasks.innerText = completed;

    remainingTasks.innerText = total - completed;

}

// ================================
// Display Tasks
// ================================

function displayTasks() {

    taskList.innerHTML = "";

    let filtered = tasks;

    if (currentFilter === "active") {

        filtered = tasks.filter(task => !task.completed);

    }

    if (currentFilter === "completed") {

        filtered = tasks.filter(task => task.completed);

    }

    const keyword = searchInput.value.toLowerCase();

    filtered = filtered.filter(task =>
        task.text.toLowerCase().includes(keyword)
    );

    if (filtered.length === 0) {

        emptyState.style.display = "block";

    } else {

        emptyState.style.display = "none";

    }

    filtered.forEach((task, index) => {

        const li = document.createElement("li");

        li.className = "task";

        if (task.completed) {

            li.classList.add("completed");

        }

        li.innerHTML = `

        <div class="task-left">

            <input type="checkbox"
            ${task.completed ? "checked" : ""}>

            <span>${task.text}</span>

        </div>

        <div class="task-actions">

            <button class="edit-btn">

                <i class="fa-solid fa-pen"></i>

            </button>

            <button class="delete-btn">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

        // Complete Task

        li.querySelector("input").addEventListener("change", () => {

            task.completed = !task.completed;

            saveTasks();

            updateCounters();

            displayTasks();

        });

        // Delete Task

        li.querySelector(".delete-btn").addEventListener("click", () => {

            const originalIndex = tasks.indexOf(task);

            tasks.splice(originalIndex, 1);

            saveTasks();

            updateCounters();

            displayTasks();

        });

        // Edit Task

        li.querySelector(".edit-btn").addEventListener("click", () => {

            const newText = prompt("Edit Task", task.text);

            if (newText && newText.trim() !== "") {

                task.text = newText.trim();

                saveTasks();

                displayTasks();

            }

        });

        taskList.appendChild(li);

    });

}

// ================================
// Add Task
// ================================

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Please enter a task.");

        return;

    }

    tasks.push({

        text: text,

        completed: false

    });

    taskInput.value = "";

    saveTasks();

    updateCounters();

    displayTasks();

}

// ================================
// Button Events
// ================================

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        addTask();

    }

});

// ================================
// Search
// ================================

searchInput.addEventListener("input", displayTasks);

// ================================
// Filters
// ================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        displayTasks();

    });

});

// ================================
// Clear Completed
// ================================

clearCompleted.addEventListener("click", () => {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();

    updateCounters();

    displayTasks();

});

// ================================
// Dark Mode
// ================================

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeBtn.querySelector("i");

    if (document.body.classList.contains("dark")) {

        icon.className = "fa-solid fa-sun";

    }

    else {

        icon.className = "fa-solid fa-moon";

    }

});

// ================================
// Initial Load
// ================================

updateCounters();

displayTasks();