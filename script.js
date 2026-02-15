// Select DOM Elements
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

// Load saved todos from localStorage
const saved = localStorage.getItem('todos');
const todos = saved ? JSON.parse(saved) : [];

function saveTodos() {
   localStorage.setItem('todos', JSON.stringify(todos));
}

function createTodoNode(todo, index) {
const li = document.createElement('li');

// Checkbox
 const checkbox = document.createElement('input');
 checkbox.type = 'checkbox';
 checkbox.checked = !!todo.completed;
 

 // Text of the todo
 const textSpan = document.createElement('span'); // Fix: use createElement
 textSpan.textContent = todo.text; // Fix: was todp.text
 textSpan.style.margin = '0 8px';
 
 if (todo.completed) {
 textSpan.style.textDecoration = 'line-through';
 }

 checkbox.addEventListener("change", () => {
 todo.completed = checkbox.checked;
 // Visual feedback
 textSpan.style.textDecoration = todo.completed ? 'line-through' : 'none';
 saveTodos();
 });

 // Edit todo
 textSpan.addEventListener("dblclick", () => {
 const newText = prompt("Edit todo", todo.text);
 if (newText !== null && newText.trim() !== "") {
 todo.text = newText.trim();
 textSpan.textContent = todo.text;
 saveTodos();
 }
 });

 // Delete todo Button
 const delBtn = document.createElement('button');
 delBtn.textContent = "Delete";
 delBtn.addEventListener('click', () => {
 todos.splice(index, 1);
 saveTodos(); // Fix: added ()
 render();
 });

 li.appendChild(checkbox);
 li.appendChild(textSpan);
li.appendChild(delBtn);

 return li;
}

function render() {
 list.innerHTML = '';

// 1. Calculate the numbers
    const done = todos.filter(t => t.completed).length;
    const remaining = todos.length - done;

    // 2. Update the HTML counters
    document.getElementById('done-count').textContent = done;
    document.getElementById('rem-count').textContent = remaining;

 // Fix: removed .array
 todos.forEach((todo, index) => {
 const node = createTodoNode(todo, index);
list.appendChild(node);
 });
}

const refreshBtn = document.getElementById('refresh-btn');

refreshBtn.addEventListener('click', () => {
    // 1. Clear the text input
    input.value = '';
    
    // 2. Re-run the render function to make sure everything looks right
    render();
    
    // 3. Optional: Give a little feedback
    console.log("Iceberg refreshed! 🐧");
});

function addTodo() {
 const text = input.value.trim(); // Fix: lowercase .value
if (!text) return;

// 1. THE CHECK: Does this text already exist in our array?
  // .some() returns true if at least one item matches our condition
  const isDuplicate = todos.some(todo => todo.text.toLowerCase() === text.toLowerCase());

  if (isDuplicate) {
    alert("You already have this task on your iceberg! 🐧");
    input.value = ''; // Optional: clear the input
    return; // STOP right here and don't add the task
  }

 todos.push({ text, completed: false });
input.value = '';
 render();
 saveTodos();
}

addBtn.addEventListener("click", addTodo);
render();