
// Get HTML Elements
let tasks = [];
let filter = "all";

const list = document.getElementById("list");
const form = document.getElementById("form");
const input = document.getElementById("text");
const count = document.getElementById("count");
const clearButton = document.getElementById("clear");

// Load Tasks from LocalStorage
function load() {
    try {
        const data = JSON.parse(localStorage.getItem("tasks"));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

// Save Tasks to LocalStorage
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display Tasks
function render() {
    list.innerHTML = "";

    let visibleTasks = tasks.filter(function(task) {
        if (filter === "active") return !task.done;
        if (filter === "done") return task.done;
        return true;
    });

    visibleTasks.forEach(function(task) {

        let li = document.createElement("li");
        li.dataset.id = task.id;

        if (task.done) {
            li.className = "done";
        }

        let label = document.createElement("span");
        label.textContent = task.text;

        let toggle = document.createElement("button");
        toggle.textContent = task.done ? "Undo" : "Done";
        toggle.dataset.action = "toggle";

        let del = document.createElement("button");
        del.textContent = "Delete";
        del.dataset.action = "delete";

        li.append(label, toggle, del);
        list.appendChild(li);
    });

    // Remaining Tasks Counter
    let remaining = tasks.filter(function(task) {
        return !task.done;
    }).length;

    count.textContent = remaining + " left";
}

// Add New Task
form.addEventListener("submit", function(e) {

    e.preventDefault();

    let text = input.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        done: false
    });

    input.value = "";

    save();
    render();
});

// Complete and Delete Tasks
list.addEventListener("click", function(e) {

    let button = e.target.closest("button");

    if (!button) return;

    let action = button.dataset.action;
    let li = button.closest("li");
    let id = Number(li.dataset.id);

    if (action === "delete") {

        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });

    }

    if (action === "toggle") {

        tasks.forEach(function(task) {
            if (task.id === id) {
                task.done = !task.done;
            }
        });

    }

    save();
    render();
});

// Filter Tasks
document.querySelector(".filters").addEventListener("click", function(e) {

    if (!e.target.matches("[data-filter]")) return;

    filter = e.target.dataset.filter;

    render();
});

// Clear Completed Tasks
clearButton.addEventListener("click", function() {

    tasks = tasks.filter(function(task) {
        return task.done === false;
    });

    save();
    render();

});

// Start Application
tasks = load();
render();
