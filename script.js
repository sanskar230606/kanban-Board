let todo = document.querySelector(".board #todo");
let progress = document.querySelector(".board #progress");
let done = document.querySelector(".board #done");
let tasks = document.querySelectorAll(".task");
let toggalModalButton = document.querySelector("#togal-modal");
let modal = document.querySelector(".modal");
let bg = document.querySelector(".bg");
let addTaskButton = document.querySelector("#add-new-task");
let coloums = [todo, progress, done];
let tasksData = {};

let draggedElement = null;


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
        // console.log("dropped");
        e.preventDefault();
        wer.appendChild(draggedElement);
        wer.classList.remove("hovor-over");
    });
}
addDragEventsOnColoums(todo);
addDragEventsOnColoums(progress);
addDragEventsOnColoums(done);


toggalModalButton.addEventListener("click", () => {
    modal.classList.toggle("active");
});
bg.addEventListener("click", () => {
    modal.classList.remove("active");
});
function renderCount() {
    coloums.forEach((col) => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right");
        count.innerHTML = tasks.length;
    });
}

addTaskButton.addEventListener("click", () => {
    let taskTitle = document.querySelector("#task-title-input").value;
    let taskDesc = document.querySelector("#task-desc-input").value;

    if(!taskTitle || !taskDesc) {
        alert("FILL NECESSERY DETAILS");
        return;
    }

    const div = document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable", "true");
    div.innerHTML =
        `
            <h2>${taskTitle}</h2>
            <p>${taskDesc}</p>
            <button>Delete</button>
        `
        ;
    todo.appendChild(div);
    coloums.forEach((col) => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right");
        tasksData[ col.id ] = Array.from(tasks).map(t => {
            return {
                title: t.querySelector("h2").innerText,
                desc: t.querySelector("p").innerText
            };
        });
        count.innerHTML = tasks.length;
    });
    div.addEventListener("drag", (e) => {
        draggedElement = div;
    });
    
    modal.classList.remove("active");
    draggedElement = div;
    // console.log(tasksData);

    
});
console.log(draggedElement);
