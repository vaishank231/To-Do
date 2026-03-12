function addTask(){

    let input = document.getElementById("taskInput");
    let task = input.value;

    if(task === ""){
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.className = "list-group-item d-flex justify-content-between align-items-center";

    li.innerHTML = `
        <div>
            <input type="checkbox" onclick="toggleTask(this)">
            <span>${task}</span>
        </div>

        <div>
            <button class="btn btn-warning btn-sm me-2" onclick="editTask(this)">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteTask(this)">Delete</button>
        </div>
    `;

    document.getElementById("taskList").appendChild(li);

    input.value="";

    updateCounter();
}

function toggleTask(element){

    let span = element.nextElementSibling;
    span.classList.toggle("completed");

    updateCounter();
}

function deleteTask(element){

    element.parentElement.parentElement.remove();

    updateCounter();
}

function editTask(element){

    let span = element.parentElement.parentElement.querySelector("span");

    let newTask = prompt("Edit task:", span.textContent);

    if(newTask !== null && newTask !== ""){
        span.textContent = newTask;
    }
}

function updateCounter(){

    let total = document.querySelectorAll("#taskList li").length;

    let completed = document.querySelectorAll("#taskList .completed").length;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
}