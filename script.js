// Array of objects for todos
let todos = [];
let currentFilter = 'all';

// Load todos from localStorage on page load
const loadTodos = () => {
    todos = JSON.parse(localStorage.getItem('todos')) || [];
    renderTodos();
};

// Load dark mode preference from localStorage
const loadDarkMode = () => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        document.body.classList.add('dark-mode');
        document.querySelector('#darkModeToggle').textContent = '☀️ Light Mode';
    }
};

// Save todos to localStorage
const saveToLocalStorage = () => {
    localStorage.setItem('todos', JSON.stringify(todos));
};

// Get filtered todos based on current filter
const getFilteredTodos = () => {
    if (currentFilter === 'active') {
        return todos.filter(todo => !todo.completed);
    } else if (currentFilter === 'completed') {
        return todos.filter(todo => todo.completed);
    }
    return todos;
};

// Update stats display (Bonus: Stats feature using reduce)
const updateStats = () => {
    const totalTodos = todos.length;
    const completedCount = todos.reduce((count, todo) => count + (todo.completed ? 1 : 0), 0);
    const statsDisplay = document.querySelector('#statsDisplay');
    if (statsDisplay) {
        statsDisplay.textContent = `${completedCount}/${totalTodos} completed`;
    }
};

// Render todos to the DOM
const renderTodos = () => {
    const todoList = document.querySelector('#todoList');
    todoList.innerHTML = ''; // Clear existing list
    
    // Update stats
    updateStats();
    
    const filteredTodos = getFilteredTodos();
    
    filteredTodos.forEach(todo => {
        // Create <li> element
        const li = document.createElement('li');
        li.className = 'list-group-item todo-item';
        li.id = `todo-${todo.id}`;
        
        // Add completed class if todo is completed
        if (todo.completed) {
            li.classList.add('completed');
        }
        
        // Create text wrapper
        const textWrapper = document.createElement('div');
        textWrapper.className = 'todo-text-wrapper';
        
        // Create text span (contentEditable)
        const textSpan = document.createElement('span');
        textSpan.className = 'todo-text';
        textSpan.textContent = todo.text;
        textSpan.setAttribute('data-id', todo.id);
        
        // Create edit icon
        const editIcon = document.createElement('span');
        editIcon.className = 'edit-icon';
        
        // Double-click to edit
        textSpan.addEventListener('dblclick', () => {
            textSpan.contentEditable = 'true';
            textSpan.focus();
            
            // Select all text
            const range = document.createRange();
            range.selectNodeContents(textSpan);
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
        });
        
        // Save on blur
        textSpan.addEventListener('blur', () => {
            textSpan.contentEditable = 'false';
            const newText = textSpan.textContent.trim();
            const todoId = parseInt(textSpan.getAttribute('data-id'));
            
            if (newText && newText !== todo.text) {
                todos = todos.map(t => t.id === todoId ? { ...t, text: newText } : t);
                saveToLocalStorage();
                renderTodos();
            } else if (!newText) {
                renderTodos();
            }
        });
        
        // Save on Enter key, cancel on Escape
        textSpan.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                textSpan.blur();
            } else if (e.key === 'Escape') {
                textSpan.textContent = todo.text;
                textSpan.blur();
            }
        });
        
        textWrapper.appendChild(textSpan);
        textWrapper.appendChild(editIcon);
        
        // Create Done button
        const doneButton = document.createElement('button');
        doneButton.className = 'btn btn-success btn-sm me-2';
        doneButton.textContent = 'Done';
        doneButton.addEventListener('click', () => toggleTodo(todo.id));
        
        // Create Delete button
        const deleteButton = document.createElement('button');
        deleteButton.className = 'btn btn-danger btn-sm';
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', () => deleteTodo(todo.id));
        
        // Append elements to li
        li.appendChild(textWrapper);
        li.appendChild(doneButton);
        li.appendChild(deleteButton);
        
        // Append li to list
        todoList.appendChild(li);
    });
};

// 1. Add Tasks (15 points)
const addTask = () =>{
    const input = document.querySelector('#todoInput');
    const text = input.value.trim();
    
    // Validate input (no empty todos)
    if (!text) {
        return;
    }
    
    // Create new todo object
    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };
    
    // Add to todos array with spread operator
    todos = [...todos, newTodo];
    
    // Save to localStorage
    saveToLocalStorage();
    
    // Clear input
    input.value = '';
    
    // Re-render list
    renderTodos();
};

// 2. Mark as Completed (15 points)
const toggleTodo = (id) => {
    // Toggle completed status using map
    todos = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    
    // Use classList.toggle('completed') on <li> element
    const liElement = document.querySelector(`#todo-${id}`);
    if (liElement) {
        liElement.classList.toggle('completed');
    }
    
    // Save to localStorage
    saveToLocalStorage();
    
    // Re-render list after toggle
    renderTodos();
};

// 3. Delete Todo (10 points)
const deleteTodo = (id) => {
    // Remove from array using filter
    todos = todos.filter(t => t.id !== id);
    
    // Save to localStorage
    saveToLocalStorage();
    
    // Re-render list
    renderTodos();
};

// 4. Filter Views (15 points)
const setFilter = (filter) => {
    currentFilter = filter;
    
    // Toggle active class on filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        if (btn.getAttribute('data-filter') === filter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Re-render list
    renderTodos();
};

// Bonus: Clear all completed todos
const clearCompleted = () => {
    todos = todos.filter(todo => !todo.completed);
    saveToLocalStorage();
    renderTodos();
};

// Bonus: Dark mode toggle (classList.toggle on body, save preference in localStorage)
const toggleDarkMode = () => {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    
    const toggleButton = document.querySelector('#darkModeToggle');
    toggleButton.textContent = isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
};

// Event Listeners
// Add task button click
document.querySelector('#addButton').addEventListener('click', addTask);

// Add task on Enter key press
document.querySelector('#todoInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Filter button clicks
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        setFilter(filter);
    });
});

// Clear completed button click (Bonus feature)
document.querySelector('#clearCompletedBtn').addEventListener('click', clearCompleted);

// Dark mode toggle button click (Bonus feature)
document.querySelector('#darkModeToggle').addEventListener('click', toggleDarkMode);

// Load todos and dark mode when page loads
loadTodos();
loadDarkMode();
