const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const pendingTasks = document.getElementById("pendingTasks");

function addTodo() {
  if (todoInput.value.trim() === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${todoInput.value}</span>
    <button onclick="deleteTodo(this)">🗑</button>
  `;

  todoList.appendChild(li);
  todoInput.value = "";
  updateCount();
}

function deleteTodo(button) {
  button.parentElement.remove();
  updateCount();
}

function clearAll() {
  todoList.innerHTML = "";
  updateCount();
}

function updateCount() {
  const count = todoList.children.length;
  pendingTasks.textContent = `You have ${count} pending tasks`;
}
