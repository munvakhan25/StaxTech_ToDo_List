let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");
// Add task function
function addTask() {
  if (taskInput.value.trim() === "") {
    alert("Please enter a task!");
    return;
  }
  let li = document.createElement("li");
  let taskText = document.createElement("span");
  taskText.innerText = taskInput.value;
  taskText.onclick = () => taskText.classList.toggle("completed");
  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "❌";
  deleteBtn.style.background = "transparent";
  deleteBtn.style.border = "none";
  deleteBtn.style.cursor = "pointer";
  deleteBtn.onclick = () => li.remove();
  li.appendChild(taskText);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
  taskInput.value = "";
}
