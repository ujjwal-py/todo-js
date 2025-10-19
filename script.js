const activeDiv = document.getElementById("activeDiv");
const completedDiv = document.getElementById("completedDiv");

const activebtn = document.getElementById("activebtn");
const completedbtn = document.getElementById("completedbtn");

showActive();
function showActive() {
    showData();
    activebtn.style.backgroundColor = "hsla(25, 100%, 55%, 1.00)";
    completedbtn.style.backgroundColor = "hsl(60,100%, 50%)";
    activeDiv.style.display = "block";
    completedDiv.style.display = "none";
};

function showCompleted() {
    showData();
    completedbtn.style.backgroundColor = "hsla(25, 100%, 55%, 1.00)";
    activebtn.style.backgroundColor = "hsl(60,100%, 50%)";
    activeDiv.style.display = "none";
    completedDiv.style.display = "block";
};   

function saveData() {
    localStorage.setItem("tasksData", activeDiv.innerHTML);
    localStorage.setItem("ctasksData", completedDiv.innerHTML);
};

function showData() {
    activeDiv.innerHTML = localStorage.getItem("tasksData");
    completedDiv.innerHTML = localStorage.getItem("ctasksData");

    const activeButtons = activeDiv.querySelectorAll(".tasksbtn");
    activeButtons.forEach(btn => {
    btn.addEventListener('click', () => completedTask(btn.parentElement));
});

    const completeButtons = completedDiv.querySelectorAll(".tasksbtn");
    completeButtons.forEach(btn => {
        btn.addEventListener('click', () => deleteTask(btn.parentElement));
    });
};

function completedTask(parentEl) {
    const parent = parentEl;

    const parentbtn = parent.querySelector("button");
    activeDiv.removeChild(parent);
    completedDiv.appendChild(parent);
    parentbtn.innerText = "🗑️";
    parent.style.backgroundColor = "hsla(25, 100%, 55%, 1.00)";
    parentbtn.style.backgroundColor = "hsl(60, 100%, 50%)";
    saveData();
};

function deleteTask(parentEl) {
    const parent = parentEl;
    completedDiv.removeChild(parent);
    saveData();
}

function addTask() {
    const inp = document.querySelector("input");
    const inpData = inp.value.trim();
    if (inpData == "") {
        window.alert("Enter a task first!");
        return;
    }
    const newTaskDiv = document.createElement("div");
    const newTask = document.createElement("p");
    const taskBtn = document.createElement("button");
    taskBtn.addEventListener('click', () => completedTask(taskBtn.parentElement));
    newTaskDiv.classList.add("newtaskdiv")
    taskBtn.innerText = "✅";
    taskBtn.classList.add("tasksbtn");
    newTask.textContent = inpData;
    newTask.classList.add("newtask");

    newTaskDiv.appendChild(newTask);
    newTaskDiv.appendChild(taskBtn);
    
    // activeTasks.push(newTaskDiv);

    activeDiv.appendChild(newTaskDiv);

    saveData();
    showActive();

    
    inp.value = "";
    // const taskArray = document.querySelectorAll(".newtaskdiv");

    // const active = document.getElementById("active");
    // active.innerText = `Currently Active Tasks - ${taskArray.length}`
    
}
 