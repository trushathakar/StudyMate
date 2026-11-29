
document.addEventListener("DOMContentLoaded", function () {

    const taskForm = document.getElementById("taskForm");
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");
    const totalCount = document.getElementById("totalCount");
    const doneCount = document.getElementById("doneCount");
    const progressPercent = document.getElementById("progressPercent");
    const clearButton = document.getElementById("clearButton");

    let tasks = [];

    try {
        tasks = JSON.parse(localStorage.getItem("studymate-tasks")) || [];
    } catch (error) {
        tasks = [];
    }

    function saveTasks() {
        localStorage.setItem("studymate-tasks", JSON.stringify(tasks));
    }

    function updateSummary() {
        let completed = tasks.filter(task => task.completed).length;

        totalCount.textContent = tasks.length;
        doneCount.textContent = completed;

        let percentage = tasks.length === 0
            ? 0
            : Math.round((completed / tasks.length) * 100);

        progressPercent.textContent = percentage + "%";
    }

    function displayTasks() {
        taskList.innerHTML = "";

        if (tasks.length === 0) {
            let message = document.createElement("li");
            message.className = "empty-state";
            message.textContent = "No tasks yet. Add your first study task above!";
            taskList.appendChild(message);
        }

        tasks.forEach(function (task) {

            let item = document.createElement("li");
            item.className = "task-item";

            if (task.completed) {
                item.classList.add("completed");
            }

            let checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.completed;

            checkbox.addEventListener("change", function () {
                task.completed = checkbox.checked;
                saveTasks();
                displayTasks();
            });

            let text = document.createElement("span");
            text.className = "task-text";
            text.textContent = task.title;

            let deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-button";

            deleteButton.addEventListener("click", function () {
                tasks = tasks.filter(t => t.id !== task.id);
                saveTasks();
                displayTasks();
            });

            item.appendChild(checkbox);
            item.appendChild(text);
            item.appendChild(deleteButton);

            taskList.appendChild(item);
        });

        updateSummary();
    }

    taskForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let title = taskInput.value.trim();

        if (title === "") {
            return;
        }

        tasks.push({
            id: Date.now(),
            title: title,
            completed: false
        });

        saveTasks();
        displayTasks();

        taskInput.value = "";
        taskInput.focus();
    });

    clearButton.addEventListener("click", function () {
        tasks = tasks.filter(task => !task.completed);
        saveTasks();
        displayTasks();
    });

    displayTasks();

});

