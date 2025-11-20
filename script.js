const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskContainer = document.getElementById("taskContainer");

let tasks = [];

function createTask (name,done){
    const taskTemplate = document.createElement("div"); 
    const span = document.createElement("span"); 
    const btnDiv = document.createElement("div"); 
    const deleteBtn = document.createElement("button"); 
    const doneBtn = document.createElement("button");

    btnDiv.append(deleteBtn,doneBtn);
    taskTemplate.append(span,btnDiv);
    taskContainer.appendChild(taskTemplate);

    //styles instant
    applyStyles(done, span, deleteBtn, taskTemplate, doneBtn, btnDiv);

    //contenido elementos
    span.textContent = name;
    deleteBtn.textContent = "Delete";
    doneBtn.textContent = "Done";

    deleteBtn.addEventListener('click',()=>{
        const indice = tasks.findIndex(task => task.name===name);
        taskTemplate.remove();        
        if (indice !== -1){
            tasks.splice(indice,1);
            saveTask();
        }        
    });
    doneBtn.addEventListener('click',() => {  
        const indice = tasks.findIndex(task => task.name===name);    
        tasks[indice].done = !tasks[indice].done;
        const isDone = tasks[indice].done;
        saveTask();
        applyStyles(isDone, span, deleteBtn, taskTemplate, doneBtn, btnDiv);
    });
}

function saveTask(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTask(){
    tasks=JSON.parse(localStorage.getItem("tasks") || '[]');    
}

function applyStyles(isDone,span,deleteBtn, taskTemplate, doneBtn,btnDiv){
    deleteBtn.disabled = isDone;
    btnDiv.className = "flex gap-3"
    deleteBtn.className = isDone ? "font-['Patrick_Hand'] text-sm p-3 rounded" : "font-['Patrick_Hand'] text-sm bg-gray-500 p-3 rounded hover:bg-gray-400";
    doneBtn.className = "font-['Patrick_Hand'] text-sm bg-gray-500 p-3 rounded hover:bg-gray-400"
    span.className = isDone ? "line-through font-['Patrick_Hand']" : "no-underline font-['Patrick_Hand']";
    doneBtn.textContent = isDone ? "Undone" : "Done";
    taskTemplate.className = isDone ? "font-['Patrick_Hand'] flex items-center bg-gray-100 justify-between py-9 px-5":"font-['Patrick_Hand'] flex items-center justify-between py-9 px-5";
}

function memory (){
    loadTask();
    tasks.forEach(itemTask =>{
        console.log(itemTask.name,itemTask.done)
        createTask(itemTask.name,itemTask.done)
    });
}

function addTask(){
    const newtask = taskInput.value.trim();
    if (!newtask){
        taskInput.value='';
        return;
    }
    tasks.push({name:newtask, done:false});
    saveTask();
    createTask(newtask,false);
    taskInput.value='';
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown',(e)=>{
    if(e.key === 'Enter') addTask();
});

memory();