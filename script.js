const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", addTask);

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    const taskSpan = document.createElement("span");
    taskSpan.className = "task-text";
    taskSpan.innerText = taskText;

    const statusSpan = document.createElement("span");
    statusSpan.className = "status";
    statusSpan.innerText = "Pending";

    const completeBtn = document.createElement("button");
    completeBtn.className = "complete-btn";
    completeBtn.innerText = "Complete";

    completeBtn.addEventListener("click", () => {
        taskSpan.classList.toggle("completed");

        if (statusSpan.innerText === "Pending") {
            statusSpan.innerText = "Completed";
            completeBtn.innerText = "Undo";
        } else {
            statusSpan.innerText = "Pending";
            completeBtn.innerText = "Complete";
        }
    });

    li.appendChild(taskSpan);
    li.appendChild(statusSpan);
    li.appendChild(completeBtn);

    taskList.appendChild(li);
    taskInput.value = "";
}
