// ============ DATA ============
const appState = {
    studyHours: 18,
    completedTasks: 12,
    overallProgress: 72,
    streak: 5,
    subjects: [
        { id: 1, name: 'Mathematics', icon: '🔢', progress: 85, lessons: '23/27' },
        { id: 2, name: 'Physics', icon: '⚛️', progress: 72, lessons: '18/25' },
        { id: 3, name: 'Chemistry', icon: '🧪', progress: 65, lessons: '16/25' },
        { id: 4, name: 'Biology', icon: '🦠', progress: 78, lessons: '20/26' },
        { id: 5, name: 'History', icon: '📜', progress: 90, lessons: '24/27' },
        { id: 6, name: 'Literature', icon: '📚', progress: 68, lessons: '17/25' }
    ],
    tasks: [
        { id: 1, text: 'Complete Math Chapter 5', completed: false },
        { id: 2, text: 'Physics Lab Report Due', completed: true },
        { id: 3, text: 'Study for Chemistry Test', completed: false },
        { id: 4, text: 'Read Literature Assignment', completed: true },
        { id: 5, text: 'Solve Biology Practice Questions', completed: false }
    ]
};

// ============ DOM ELEMENTS ============
const greeting = document.getElementById('greeting');
const studyHoursElement = document.getElementById('studyHours');
const completedTasksElement = document.getElementById('completedTasks');
const overallProgressElement = document.getElementById('overallProgress');
const streakElement = document.getElementById('streak');
const subjectsGrid = document.getElementById('subjectsGrid');
const tasksList = document.getElementById('tasksList');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskInputContainer = document.getElementById('taskInputContainer');
const taskInput = document.getElementById('taskInput');
const submitTaskBtn = document.getElementById('submitTaskBtn');
const cancelTaskBtn = document.getElementById('cancelTaskBtn');
const notification = document.getElementById('notification');
const startStudyBtn = document.getElementById('startStudyBtn');
const breakBtn = document.getElementById('breakBtn');
const resourcesBtn = document.getElementById('resourcesBtn');
const settingsBtn = document.getElementById('settingsBtn');

// ============ INITIALIZE APP ============
function initializeApp() {
    setGreeting();
    updateStats();
    renderSubjects();
    renderTasks();
    attachEventListeners();
}

// ============ GREETING ============
function setGreeting() {
    const hour = new Date().getHours();
    let greetingText = 'Good Morning';
    
    if (hour >= 12 && hour < 18) {
        greetingText = 'Good Afternoon';
    } else if (hour >= 18) {
        greetingText = 'Good Evening';
    }
    
    greeting.textContent = greetingText + ', John!';
}

// ============ UPDATE STATS ============
function updateStats() {
    studyHoursElement.textContent = appState.studyHours;
    completedTasksElement.textContent = appState.completedTasks;
    overallProgressElement.textContent = appState.overallProgress + '%';
    streakElement.textContent = appState.streak;
}

// ============ RENDER SUBJECTS ============
function renderSubjects() {
    subjectsGrid.innerHTML = '';
    
    appState.subjects.forEach(subject => {
        const subjectCard = document.createElement('div');
        subjectCard.className = 'subject-card';
        subjectCard.innerHTML = `
            <div class="subject-header">
                <span class="subject-name">${subject.name}</span>
                <span class="subject-icon">${subject.icon}</span>
            </div>
            <p class="subject-description">Progress: ${subject.progress}%</p>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${subject.progress}%"></div>
            </div>
            <div class="progress-text">
                <span>Completed</span>
                <span>${subject.lessons}</span>
            </div>
        `;
        
        subjectCard.addEventListener('click', () => {
            showNotification(`${subject.name} - Keep up the great work! 🌟`);
        });
        
        subjectsGrid.appendChild(subjectCard);
    });
}

// ============ RENDER TASKS ============
function renderTasks() {
    tasksList.innerHTML = '';
    
    if (appState.tasks.length === 0) {
        tasksList.innerHTML = `
            <div class="empty-state">
                <p>✨ No tasks yet. You're all caught up!</p>
                <p style="font-size: 0.9rem;">Add a new task to get started.</p>
            </div>
        `;
        return;
    }
    
    appState.tasks.forEach(task => {
        const taskItem = document.createElement('div');
        taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
        taskItem.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} 
                   data-task-id="${task.id}">
            <span class="task-text">${task.text}</span>
            <button class="task-delete" data-task-id="${task.id}">Delete</button>
        `;
        
        const checkbox = taskItem.querySelector('.task-checkbox');
        checkbox.addEventListener('change', () => toggleTaskCompletion(task.id));
        
        const deleteBtn = taskItem.querySelector('.task-delete');
        deleteBtn.addEventListener('click', () => deleteTask(task.id));
        
        tasksList.appendChild(taskItem);
    });
}

// ============ TASK MANAGEMENT ============
function toggleTaskCompletion(taskId) {
    const task = appState.tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        if (task.completed) {
            appState.completedTasks++;
            showNotification('Great job! Task completed! 🎉');
        } else {
            appState.completedTasks--;
        }
        updateStats();
        renderTasks();
    }
}

function deleteTask(taskId) {
    const taskIndex = appState.tasks.findIndex(t => t.id === taskId);
    if (taskIndex !== -1) {
        const task = appState.tasks[taskIndex];
        if (task.completed) {
            appState.completedTasks--;
        }
        appState.tasks.splice(taskIndex, 1);
        updateStats();
        renderTasks();
        showNotification('Task deleted.');
    }
}

function addNewTask(text) {
    if (text.trim() === '') {
        showNotification('⚠️ Task cannot be empty!');
        return;
    }
    
    const newTask = {
        id: Math.max(...appState.tasks.map(t => t.id), 0) + 1,
        text: text,
        completed: false
    };
    
    appState.tasks.unshift(newTask);
    renderTasks();
    showNotification('✅ Task added successfully!');
}

// ============ NOTIFICATION ============
function showNotification(message) {
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// ============ EVENT LISTENERS ============
function attachEventListeners() {
    // Add Task
    addTaskBtn.addEventListener('click', () => {
        taskInputContainer.style.display = 'flex';
        taskInput.focus();
    });
    
    submitTaskBtn.addEventListener('click', () => {
        const taskText = taskInput.value;
        addNewTask(taskText);
        taskInput.value = '';
        taskInputContainer.style.display = 'none';
    });
    
    cancelTaskBtn.addEventListener('click', () => {
        taskInput.value = '';
        taskInputContainer.style.display = 'none';
    });
    
    // Task input - Enter key
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const taskText = taskInput.value;
            addNewTask(taskText);
            taskInput.value = '';
            taskInputContainer.style.display = 'none';
        }
    });
    
    // Quick Actions
    startStudyBtn.addEventListener('click', () => {
        appState.studyHours += 1;
        appState.streak = Math.min(appState.streak + 1, 365);
        updateStats();
        showNotification('🚀 Study session started! Focus time: 60 minutes');
    });
    
    breakBtn.addEventListener('click', () => {
        showNotification('☕ Take a 5-15 minute break. You deserve it!');
    });
    
    resourcesBtn.addEventListener('click', () => {
        showNotification('📚 Loading resources... (Demo Feature)');
    });
    
    settingsBtn.addEventListener('click', () => {
        showNotification('⚙️ Settings panel (Demo Feature)');
    });
}

// ============ LOAD APP ON READY ============
document.addEventListener('DOMContentLoaded', initializeApp);

// ============ BONUS: LOCAL STORAGE (Optional) ============
// Uncomment to enable data persistence
/*
function saveToLocalStorage() {
    localStorage.setItem('appState', JSON.stringify(appState));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('appState');
    if (saved) {
        Object.assign(appState, JSON.parse(saved));
    }
}

// Update the initial render:
// loadFromLocalStorage();
// initializeApp();

// Add before closing event:
// window.addEventListener('beforeunload', saveToLocalStorage);
*/
