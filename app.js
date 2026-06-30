const taskInput = document.querySelector("#task-input");
const addBtn = document.querySelector("#add-task-btn");

const taskList = document.querySelector(".task-list-section");

const allBtn = document.querySelector(".filter-btn:nth-child(1)");
const pendingBtn = document.querySelector(".filter-btn:nth-child(2)");
const completedBtn = document.querySelector(".filter-btn:nth-child(3)");

const totalTask = document.querySelector(".total-task");
const completedTask = document.querySelector(".completed");


addBtn.addEventListener("click", () => {
    let task = taskInput.value.trim();

    if (task === ""){
        alert("Please enter a task");
        return;
    }


    const taskCard = document.createElement("div");
    taskCard.classList.add("task-card");

    taskCard.innerHTML = `
        <div class="task-info">
            <input type="checkbox" class="check">

            <div>
                <h3 class="task-title">${task}</h3>
                <span class="task-status">Pending</span>
            </div>
        </div>

        <button class="delete-btn">
            <img src="Img/icons8-delete-16.png" alt="Delete">
        </button>
    `;

    taskList.appendChild(taskCard);
    updateTotalTask();
    taskInput.value = "";  

    const deleteBtn = taskCard.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", () => {
    taskCard.remove();
    updateTotalTask();
    updateCompletedTask();
    });

    const checkBox = taskCard.querySelector(".check");
    const taskTitle = taskCard.querySelector(".task-title");
    const taskStatus = taskCard.querySelector(".task-status");

    checkBox.addEventListener("change", () => {
        if (checkBox.checked){
            taskStatus.innerText = "Completed";
            taskStatus.style.color = "green";

            taskTitle.style.textDecoration = "line-through";
        }
        else{
            taskStatus.innerText = "Pending";
            taskStatus.style.color = "#e3ba27";

            taskTitle.style.textDecoration = "none";
        }
        updateCompletedTask();
    });
});


function updateTotalTask() {
    const total = document.querySelectorAll(".task-card").length;
    totalTask.innerText = total;
}

function updateCompletedTask() {
    const complete = document.querySelectorAll(".check:checked").length;
    completedTask.innerText = complete;
}


taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter"){
        addBtn.click();
    }
});



