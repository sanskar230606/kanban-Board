let todo = document.querySelector(".board #todo");
let progress = document.querySelector(".board #progress");
let done = document.querySelector(".board #done");
let tasks = document.querySelectorAll(".task")
// modal related
let toggalModalButton = document.querySelector("#togal-modal");
let modal = document.querySelector(".modal");
let bg = document.querySelector(".bg");
let addTaskButton = document.querySelector("#add-new-task");
let coloums = [todo, progress, done];
let tasksData = {};
let draggedElement = null;

function addTask(title, desc, coloum) {
    const div = document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable", "true");
    div.innerHTML =
        `
            <h2>${title}</h2>
            <p>${desc}</p>
            <button>Delete</button>
        `
    ;
    coloum.appendChild(div);
    div.addEventListener("drag", (e) => {
        draggedElement = div;
    });
    let deleteButton = div.querySelector("button");
    deleteButton.addEventListener("click",()=>{
        div.remove();
        renderCount();
    });
    return div;
}
function renderCount() {
    coloums.forEach((col) => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right");
        tasksData[col.id] = Array.from(tasks).map(t => {
            return {
                title: t.querySelector("h2").innerText,
                desc: t.querySelector("p").innerText
            };
        });
        localStorage.setItem("tasks", JSON.stringify(tasksData));
        count.innerHTML = tasks.length;
    });
}
if (localStorage.getItem("tasks")) {
    const data = JSON.parse(localStorage.getItem("tasks"));
    for (const col in data) {
        const coloum = document.querySelector(`#${col}`);
        data[col].forEach((task) => {
            addTask(task.title, task.desc, coloum);
        });
    }renderCount();
}renderCount();
tasks.forEach(task => {
    task.addEventListener("drag", (e) => {
        draggedElement = task;
    })
});
function addDragEventsOnColoums(wer) {
    wer.addEventListener("dragenter", (e) => {
        e.preventDefault();
        wer.classList.add("hovor-over");
    });
    wer.addEventListener("dragleave", (e) => {
        e.preventDefault();
        wer.classList.remove("hovor-over");
    });
    wer.addEventListener("dragover", (e) => {
        e.preventDefault();
    });
    wer.addEventListener("drop", (e) => {
        e.preventDefault();
        wer.appendChild(draggedElement);
        wer.classList.remove("hovor-over");
        renderCount();
    });
}
addDragEventsOnColoums(todo);
addDragEventsOnColoums(progress);
addDragEventsOnColoums(done);
// add task main buttton before modal
toggalModalButton.addEventListener("click", () => {
    modal.classList.toggle("active");
});
bg.addEventListener("click", () => {
    modal.classList.remove("active");
});
addTaskButton.addEventListener("click", () => {
    let taskTitle = document.querySelector("#task-title-input").value;
    let taskDesc  = document.querySelector("#task-desc-input").value;
    if (!taskTitle || !taskDesc) {
        alert("FILL NECESSERY DETAILS");
        return;
    }
    addTask(taskTitle, taskDesc, todo);
    document.querySelector("#task-title-input").value="";
    document.querySelector("#task-desc-input").value="";
    renderCount();
    modal.classList.remove("active");
});
