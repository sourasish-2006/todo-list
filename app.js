document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const taskCount = document.getElementById('task-count');
    const emptyState = document.getElementById('empty-state');
    const dateDisplay = document.getElementById('date-display');

    let todos = JSON.parse(localStorage.getItem('todos')) || [];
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
            todoInput.value = '';
            todoInput.focus();
        }
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderTodos();
        });
    });

    function addTodo(text) {
        const todo = {
            id: Date.now().toString(),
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
        todos = todos.filter(todo => todo.id !== id);
        saveAndRender();
    }

    function saveAndRender() {
        localStorage.setItem('todos', JSON.stringify(todos));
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
                li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
                
                li.innerHTML = `
                    <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''} title="Mark as ${todo.completed ? 'active' : 'completed'}">
                    <span class="todo-text">${escapeHTML(todo.text)}</span>
                    <button class="delete-btn" title="Delete task">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                `;

                const checkbox = li.querySelector('.todo-checkbox');
                checkbox.addEventListener('change', () => toggleTodo(todo.id));

                const deleteBtn = li.querySelector('.delete-btn');
                deleteBtn.addEventListener('click', () => {
                    li.style.animation = 'slideIn 0.3s ease reverse forwards';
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
