const taskInput = document.getElementById("taskInput");

const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function(){

    const taskName = taskInput.value.trim();

    if(taskName === ""){
        alert("Vui lòng nhập công việc!");
        return;
    }

    const li = document.createElement("li");

    li.textContent = taskName;

    taskList.appendChild(li);

    taskInput.value = "";

});