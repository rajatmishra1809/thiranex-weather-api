// --- STATE MANAGEMENT ---
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';

// --- DOM ELEMENTS ---
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const filterBtns = document.querySelectorAll('.filter-btn');
const itemsLeft = document.getElementById('items-left');

// --- APP FUNCTIONS ---

// Save to LocalStorage
const saveToLocalStorage = () => {
    localStorage.setItem('todos', JSON.stringify(todos));
};

// Render UI based on state and current filter
const render = () => {
    todoList.innerHTML = '';

    // Filter logic
    const filteredTodos = todos.filter(todo => {
        if (currentFilter === 'active') return !todo.completed;
        if (currentFilter === 'completed') return todo.completed;
        return true; // 'all'
    });

    // Create and Append DOM elements dynamically
    filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.dataset.id = todo.id;

        li.innerHTML = `
            <input type="checkbox" class="toggle-checkbox" ${todo.completed ? 'checked' : ''}>
            <span class="task-text">${todo.text}</span>
            <div class="btn-group">
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;

        todoList.appendChild(li);
    });

    // Update active items count
    const activeCount = todos.filter(t => !t.completed).length;
    itemsLeft.textContent = `${activeCount} item${activeCount !== 1 ? 's' : ''} left`;
};

// --- CRUD OPERATIONS ---

// CREATE
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (!text) return;

    const newTodo = {
        id: Date.now().toString(), // unique ID
        text: text,
        completed: false
    };

    todos.push(newTodo);
    saveToLocalStorage();
    render();
    todoInput.value = '';
});

// EVENT DELEGATION (Handles Read/Toggle, Update, and Delete inside <ul>)
todoList.addEventListener('click', (e) => {
    const target = e.target;
    const todoItem = target.closest('.todo-item');
    if (!todoItem) return;

    const id = todoItem.dataset.id;
    const todoIndex = todos.findIndex(t => t.id === id);

    // TOGGLE (Update completed status)
    if (target.classList.contains('toggle-checkbox')) {
        todos[todoIndex].completed = target.checked;
        saveToLocalStorage();
        render();
    }

    // DELETE
    if (target.classList.contains('delete-btn')) {
        todos = todos.filter(t => t.id !== id);
        saveToLocalStorage();
        render();
    }

    // EDIT (Inline replacement)
    if (target.classList.contains('edit-btn')) {
        const textSpan = todoItem.querySelector('.task-text');
        const currentText = textSpan.textContent;

        // Replace span with an input field
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'edit-input';
        input.value = currentText;
        todoItem.replaceChild(input, textSpan);
        input.focus();

        // Save inline edit on Enter key or Blur
        const saveEdit = () => {
            const updatedText = input.value.trim();
            if (updatedText) {
                todos[todoIndex].text = updatedText;
                saveToLocalStorage();
            }
            render();
        };

        input.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') saveEdit();
        });
        input.addEventListener('blur', saveEdit);
    }
});

// --- FILTER HANDLING ---
document.querySelector('.filters').addEventListener('click', (e) => {
    if (!e.target.classList.contains('filter-btn')) return;

    // Toggle active class on buttons
    filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    // Update state and re-render
    currentFilter = e.target.dataset.filter;
    render();
});

// --- INITIAL RENDER ---
render();