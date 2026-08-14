// ========================================
// GET HTML ELEMENTS
// ========================================

const todoInput = document.getElementById("todo-input");

const addButton = document.getElementById("add-btn");

const todoList = document.getElementById("todo-list");

const taskCount = document.getElementById("task-count");

const clearButton = document.getElementById("clear-btn");

const emptyMessage = document.getElementById("empty-message");


// ========================================
// LOAD SAVED TASKS
// ========================================

let tasks = JSON.parse(
    localStorage.getItem("renzTasks")
) || [];

renderTasks();


// ========================================
// ADD TASK
// ========================================

function addTask() {

    const text = todoInput.value.trim();

    // Don't add empty tasks
    if (text === "") {
        return;
    }


    const task = {

        id: Date.now(),

        text: text,

        completed: false

    };


    tasks.push(task);

    saveTasks();

    todoInput.value = "";

    renderTasks();
}


// ========================================
// DISPLAY TASKS
// ========================================

function renderTasks() {

    todoList.innerHTML = "";


    tasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "todo-item";


        if (task.completed) {

            li.classList.add("completed");

        }


        // Complete button

        const completeButton =
            document.createElement("button");

        completeButton.className =
            "complete-btn";


        completeButton.addEventListener(
            "click",
            () => toggleTask(task.id)
        );


        // Task text

        const taskText =
            document.createElement("span");

        taskText.className =
            "task-text";

        taskText.textContent =
            task.text;


        // Delete button

        const deleteButton =
            document.createElement("button");

        deleteButton.className =
            "delete-btn";

        deleteButton.textContent =
            "✕";


        deleteButton.addEventListener(
            "click",
            () => deleteTask(task.id)
        );


        // Put everything together

        li.appendChild(completeButton);

        li.appendChild(taskText);

        li.appendChild(deleteButton);


        todoList.appendChild(li);

    });


    updateTaskCount();

    updateEmptyMessage();
}


// ========================================
// COMPLETE TASK
// ========================================

function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {

            return {
                ...task,
                completed: !task.completed
            };

        }

        return task;

    });


    saveTasks();

    renderTasks();
}


// ========================================
// DELETE TASK
// ========================================

function deleteTask(id) {

    tasks = tasks.filter(
        task => task.id !== id
    );


    saveTasks();

    renderTasks();
}


// ========================================
// CLEAR COMPLETED TASKS
// ========================================

clearButton.addEventListener(
    "click",
    () => {

        tasks = tasks.filter(
            task => !task.completed
        );

        saveTasks();

        renderTasks();

    }
);


// ========================================
// ADD BUTTON
// ========================================

addButton.addEventListener(
    "click",
    addTask
);


// ========================================
// ENTER KEY
// ========================================

todoInput.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            addTask();

        }

    }
);


// ========================================
// UPDATE TASK COUNT
// ========================================

function updateTaskCount() {

    const remainingTasks =
        tasks.filter(
            task => !task.completed
        ).length;


    taskCount.textContent =
        remainingTasks;
}


// ========================================
// EMPTY MESSAGE
// ========================================

function updateEmptyMessage() {

    if (tasks.length === 0) {

        emptyMessage.style.display =
            "block";

    } else {

        emptyMessage.style.display =
            "none";

    }
}


// ========================================
// SAVE TASKS
// ========================================

function saveTasks() {

    localStorage.setItem(
        "renzTasks",
        JSON.stringify(tasks)
    );
}