var taskInput = document.querySelector("#task");
var addBtn = document.querySelector("#addBtn");
var taskList = document.querySelector("#taskList");

addBtn.addEventListener("click", function(){

    let taskText = taskInput.value;

    if(taskText !== ""){

        let p = document.createElement("p");
        p.innerText = taskText;

        p.addEventListener("click", function(){
            p.classList.toggle("completed");
        });

        taskList.appendChild(p);
        taskInput.value="";
    }

});