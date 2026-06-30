function addTask() {
    let task = document.getElementById("taskInput").value;

    if(task === "") {
        alert("Please enter task");
        return;
    }

    let p = document.createElement("p");
    p.innerText = task;
    p.draggable = true;
    p.ondragstart = dragTask;
    p.onclick = moveTask;
    p.ondblclick = deleteTask;

    let todoColumn = document.querySelectorAll(".column")[0];
    todoColumn.appendChild(p);

    document.getElementById("taskInput").value = "";
    updateDashboard();
}

function moveTask() {
    let columns = document.querySelectorAll(".column");

    if(this.parentElement === columns[0]) {
        columns[1].appendChild(this);
        updateDashboard();
    } 
    else if(this.parentElement === columns[1]) {
        columns[2].appendChild(this);
        updateDashboard();
    }
}
function deleteTask() {
    let columns = document.querySelectorAll(".column");

    if (this.parentElement === columns[2]) {
        this.remove();
        saveTasks();
        updateDashboard();
    }
}
function updateDashboard() {
    let total = document.querySelectorAll(".column p").length;
    let pending = document.querySelectorAll(".column")[0].querySelectorAll("p").length;
    let completed = document.querySelectorAll(".column")[2].querySelectorAll("p").length;

    document.getElementById("total").innerText = "Total Tasks: " + total;
    document.getElementById("pending").innerText = "Pending: " + pending;
    document.getElementById("completed").innerText = "Completed: " + completed;
}
let draggedTask = null;

function dragTask() {
    draggedTask = this;
}

function allowDrop(event) {
    event.preventDefault();
}

function dropTask(event) {
    event.preventDefault();

    if (draggedTask) {
        event.currentTarget.appendChild(draggedTask);
        updateDashboard();
    }
}
function logout() {
    window.location.href = "login.html";
}