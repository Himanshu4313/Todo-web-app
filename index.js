const inputText = document.getElementById("input-task-box");
const addBtn = document.getElementById("add-task-btn");
const listContainer = document.getElementsByClassName("todo-list-container");

let taskArray = JSON.parse(localStorage.getItem("task")) || [];

taskArray.forEach((element) => {
  console.log(element);
  renderTask(element);
});

addBtn.addEventListener("click", () => {
  const taskText = inputText.value;
  // apply check here for input taskText
  if (taskText == "") {
    return;
  }

  const newtask = {
    id: Date.now(),
    task: taskText,
    completed: false,
  };

  taskArray.push(newtask);

  //once we store the taskText inside the listArray then we also store in localstorage

  localStorage.setItem("task", JSON.stringify(taskArray));

  console.log(taskArray);

  renderTask(newtask);
  inputText.value = "";
});

function renderTask(task) {
  const li = document.createElement("li");
  li.setAttribute("class", "display");
  li.setAttribute("data-id", `${task.id}`);

  li.innerHTML = `
      <span>${task.task}</span>
      <button class="del-todo">delete</button>      
  `;

  if (task.completed) {
    li.classList.add("completed");
  }

  li.addEventListener("click", (e) => {
    console.log("Click li");
    // if user can cilick on delete we simply return from here
    if (e.target.tagName === "button") {
      return;
    }
    task.completed = !task.completed;
    li.classList.toggle("completed");
    localStorage.setItem("task", JSON.stringify(taskArray));
  });

  li.querySelector("button").addEventListener("click", (e) => {
    e.stopPropagation(); //prevent bubbling event occur
    taskArray = taskArray.filter((t) => {
      if (t.id !== task.id) {
        return t;
      }
    });

    //we can remove particullar li
    li.remove();
    console.log("After update ", taskArray);
    localStorage.setItem("task", JSON.stringify(taskArray));
  });

  //listContainer return HTMLcollection so we don't directly
  // append child element that why i use index of array.
  listContainer[0].appendChild(li);
}
