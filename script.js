// ========================================
// State Management
// ========================================
let tasks = [];
let currentFilter = 'all';
let draggedElement = null;

// ========================================
// DOM Elements
// ========================================
const taskInput = document.getElementById('taskInput');
const addTaskForm = document.getElementById('addTaskForm');
const tasksList = document.getElementById('tasksList');
const emptyState = document.getElementById('emptyState');
const filterButtons = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('themeToggle');

// ========================================
// Initialize App
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    loadTasksFromStorage();
    loadThemeFromStorage();
    renderTasks();
    updateCounts();
    setupEventListeners();
});

// ========================================
// Event Listeners Setup
// ========================================
function setupEventListeners() {
    // Add task form
    addTaskForm.addEventListener('submit', handleAddTask);

    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => handleFilterChange(btn.dataset.filter));
    });

    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
}

// ========================================
// Add Task
// ========================================
function handleAddTask(e) {
    e.preventDefault();
    
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        taskInput.classList.add('shake');
        setTimeout(() => taskInput.classList.remove('shake'), 300);
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    saveTasksToStorage();
    renderTasks();
    updateCounts();
    
    taskInput.value = '';
    taskInput.focus();
}

// ========================================
// Render Tasks
// ========================================
function renderTasks() {
    tasksList.innerHTML = '';
    
    const filteredTasks = getFilteredTasks();
    
    if (filteredTasks.length === 0) {
        emptyState.classList.add('show');
        return;
    } else {
        emptyState.classList.remove('show');
    }

    filteredTasks.forEach((task, index) => {
        const taskElement = createTaskElement(task, index);
        tasksList.appendChild(taskElement);
    });
}

// ========================================
// Create Task Element
// ========================================
function createTaskElement(task, index) {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.draggable = true;
    li.dataset.id = task.id;
    li.dataset.index = index;

    li.innerHTML = `
        <span class="drag-handle">⋮⋮</span>
        <div class="task-checkbox"></div>
        <span class="task-text">${escapeHtml(task.text)}</span>
        <button class="btn-delete" aria-label="Delete task">×</button>
    `;

    // Event listeners
    const checkbox = li.querySelector('.task-checkbox');
    const deleteBtn = li.querySelector('.btn-delete');
    const taskText = li.querySelector('.task-text');

    checkbox.addEventListener('click', () => toggleTaskComplete(task.id));
    deleteBtn.addEventListener('click', () => deleteTask(task.id));
    taskText.addEventListener('dblclick', () => makeEditable(taskText, task.id));

    // Drag and drop events
    li.addEventListener('dragstart', handleDragStart);
    li.addEventListener('dragend', handleDragEnd);
    li.addEventListener('dragover', handleDragOver);
    li.addEventListener('drop', handleDrop);
    li.addEventListener('dragleave', handleDragLeave);

    return li;
}

// ========================================
// Toggle Task Complete
// ========================================
function toggleTaskComplete(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveTasksToStorage();
        renderTasks();
        updateCounts();
    }
}

// ========================================
// Delete Task
// ========================================
function deleteTask(taskId) {
    tasks = tasks.filter(t => t.id !== taskId);
    saveTasksToStorage();
    renderTasks();
    updateCounts();
}

// ========================================
// Make Task Editable
// ========================================
function makeEditable(taskTextElement, taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (!task || task.completed) return;

    const originalText = taskTextElement.textContent;
    taskTextElement.contentEditable = true;
    taskTextElement.focus();

    // Select all text
    const range = document.createRange();
    range.selectNodeContents(taskTextElement);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);

    const finishEditing = () => {
        taskTextElement.contentEditable = false;
        const newText = taskTextElement.textContent.trim();

        if (newText === '') {
            taskTextElement.textContent = originalText;
        } else if (newText !== originalText) {
            task.text = newText;
            saveTasksToStorage();
        }
    };

    taskTextElement.addEventListener('blur', finishEditing, { once: true });
    taskTextElement.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            taskTextElement.blur();
        } else if (e.key === 'Escape') {
            taskTextElement.textContent = originalText;
            taskTextElement.blur();
        }
    });
}

// ========================================
// Drag and Drop Handlers
// ========================================
function handleDragStart(e) {
    draggedElement = this;
    this.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', this.innerHTML);
}

function handleDragEnd(e) {
    this.classList.remove('dragging');
    
    // Remove drag-over class from all items
    document.querySelectorAll('.task-item').forEach(item => {
        item.classList.remove('drag-over');
    });
}

function handleDragOver(e) {
    if (e.preventDefault) {
        e.preventDefault();
    }
    
    e.dataTransfer.dropEffect = 'move';
    
    const afterElement = getDragAfterElement(tasksList, e.clientY);
    const dragging = document.querySelector('.dragging');
    
    if (afterElement == null) {
        tasksList.appendChild(dragging);
    } else {
        tasksList.insertBefore(dragging, afterElement);
    }

    return false;
}

function handleDrop(e) {
    if (e.stopPropagation) {
        e.stopPropagation();
    }

    this.classList.remove('drag-over');

    if (draggedElement !== this) {
        // Get new order from DOM
        const taskElements = Array.from(tasksList.querySelectorAll('.task-item'));
        const newOrder = taskElements.map(el => parseInt(el.dataset.id));
        
        // Reorder tasks array
        const reorderedTasks = [];
        newOrder.forEach(id => {
            const task = tasks.find(t => t.id === id);
            if (task) reorderedTasks.push(task);
        });
        
        tasks = reorderedTasks;
        saveTasksToStorage();
        renderTasks();
    }

    return false;
}

function handleDragLeave(e) {
    this.classList.remove('drag-over');
}

function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.task-item:not(.dragging)')];

    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;

        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

// ========================================
// Filter Functions
// ========================================
function handleFilterChange(filter) {
    currentFilter = filter;
    
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
        }
    });

    renderTasks();
}

function getFilteredTasks() {
    switch (currentFilter) {
        case 'done':
            return tasks.filter(task => task.completed);
        case 'pending':
            return tasks.filter(task => !task.completed);
        default:
            return tasks;
    }
}

// ========================================
// Update Counts
// ========================================
function updateCounts() {
    const allCount = tasks.length;
    const doneCount = tasks.filter(t => t.completed).length;
    const pendingCount = tasks.filter(t => !t.completed).length;

    document.getElementById('countAll').textContent = allCount;
    document.getElementById('countDone').textContent = doneCount;
    document.getElementById('countPending').textContent = pendingCount;
}

// ========================================
// Theme Management
// ========================================
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

function loadThemeFromStorage() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

// ========================================
// LocalStorage Functions
// ========================================
function saveTasksToStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasksFromStorage() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
}

// ========================================
// Utility Functions
// ========================================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ========================================
// Keyboard Shortcuts
// ========================================
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to focus input
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        taskInput.focus();
    }
});
