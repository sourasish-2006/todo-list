document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const taskCount = document.getElementById('task-count');
    const emptyState = document.getElementById('empty-state');
    const dateDisplay = document.getElementById('date-display');

    let todos = loadTodos();
    const removingIds = new Set();
    let currentFilter = 'all';

    // Set today's date
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    dateDisplay.textContent = new Date().toLocaleDateString('en-US', options);

    // Initial render
    renderTodos();

    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = todoInput.value.trim();
        if (text) {
            addTodo(text);
        }
        todoInput.value = '';
        todoInput.focus();
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderTodos();
        });
    });

    function loadTodos() {
        try {
            const parsed = JSON.parse(localStorage.getItem('todos'));
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }

    function generateId() {
        if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
            return crypto.randomUUID();
        }
        return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    }

    function addTodo(text) {
        const todo = {
            id: generateId(),
            text,
            completed: false
        };
        todos.push(todo);
        saveAndRender();
    }

    function toggleTodo(id) {
        todos = todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        saveAndRender();
    }

    function deleteTodo(id) {
        removingIds.delete(id);
        todos = todos.filter(todo => todo.id !== id);
        saveAndRender();
    }

    function saveAndRender() {
        try {
            localStorage.setItem('todos', JSON.stringify(todos));
        } catch {
            // Ignore storage quota or privacy mode errors
        }
        renderTodos();
    }

    function renderTodos() {
        todoList.innerHTML = '';
        
        let filteredTodos = todos;
        if (currentFilter === 'active') {
            filteredTodos = todos.filter(t => !t.completed);
        } else if (currentFilter === 'completed') {
            filteredTodos = todos.filter(t => t.completed);
        }

        if (todos.length === 0) {
            emptyState.classList.remove('hidden');
            emptyState.querySelector('h3').textContent = 'All caught up!';
            emptyState.querySelector('p').textContent = 'You have no tasks here.';
        } else if (filteredTodos.length === 0) {
            emptyState.classList.remove('hidden');
            emptyState.querySelector('h3').textContent = 'No tasks found';
            emptyState.querySelector('p').textContent = `No ${currentFilter} tasks to show.`;
        } else {
            emptyState.classList.add('hidden');
            
            filteredTodos.forEach(todo => {
                const li = document.createElement('li');
                const isRemoving = removingIds.has(todo.id);
                li.className = `todo-item${todo.completed ? ' completed' : ''}${isRemoving ? ' removing' : ''}`;

                li.innerHTML = `
                    <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''} title="Mark as ${todo.completed ? 'active' : 'completed'}">
                    <span class="todo-text">${escapeHTML(todo.text)}</span>
                    <button type="button" class="delete-btn" title="Delete task" ${isRemoving ? 'disabled' : ''}>
                        <i class="fas fa-trash-alt" aria-hidden="true"></i>
                    </button>
                `;

                const checkbox = li.querySelector('.todo-checkbox');
                checkbox.setAttribute('aria-label', `Mark "${todo.text}" as ${todo.completed ? 'active' : 'completed'}`);
                checkbox.addEventListener('change', () => toggleTodo(todo.id));

                const deleteBtn = li.querySelector('.delete-btn');
                deleteBtn.setAttribute('aria-label', `Delete "${todo.text}"`);
                deleteBtn.addEventListener('click', () => {
                    if (removingIds.has(todo.id)) return;
                    removingIds.add(todo.id);
                    deleteBtn.disabled = true;
                    li.classList.add('removing');
                    setTimeout(() => deleteTodo(todo.id), 300);
                });

                todoList.appendChild(li);
            });
        }

        // Update count
        const activeCount = todos.filter(t => !t.completed).length;
        taskCount.textContent = `${activeCount} task${activeCount !== 1 ? 's' : ''} left`;
    }

    function escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
});
