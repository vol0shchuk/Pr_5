let input = document.getElementById("taskInput");
let list = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
render();

input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && input.value.trim() !== "") {
        let now = new Date();
        let date = now.toLocaleDateString();
        let time = now.toLocaleTimeString().slice(0,5);

        tasks.push({
            text: input.value,
            completed: false,
            datetime: `${date}, ${time}`
        });

        input.value = "";
        save();
        render();
    }
});

function render(filter = "all") {
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        if (
            filter === "active" && task.completed ||
            filter === "completed" && !task.completed
        ) return;

        let li = document.createElement("li");

        if (!task.completed) {
            let checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.onclick = () => toggle(index);
            li.appendChild(checkbox);
        }

        let span = document.createElement("span");
        span.className = "task-text";
        span.innerHTML = `${task.text} <br><small>${task.datetime}</small>`;

        if (task.completed) span.classList.add("completed");

        span.ondblclick = function () {
            let editInput = document.createElement("input");
            editInput.value = task.text;

            editInput.onkeydown = function (e) {
                if (e.key === "Enter") {
                    task.text = editInput.value;
                    save();
                    render();
                }
            };

            li.replaceChild(editInput, span);
            editInput.focus();
        };

        li.appendChild(span);

        let del = document.createElement("span");
        del.className = "delete";
        del.innerHTML = "✖";
        del.onclick = () => remove(index);

        li.appendChild(del);
        list.appendChild(li);
    });
}

function toggle(index) {
    tasks[index].completed = true;
    save();
    render();
}

function remove(index) {
    tasks.splice(index, 1);
    save();
    render();
}

function showAll() {
    render("all");
}

function showActive() {
    render("active");
}

function showCompleted() {
    render("completed");
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
