// HabitKeeper Web - Logic

// State management
let habits = [];

// DOM Elements
const form = document.getElementById('habit-form');
const input = document.getElementById('habit-input');
const habitList = document.getElementById('habit-list');
const emptyState = document.getElementById('empty-state');
const totalStat = document.getElementById('total-stat');
const pendingStat = document.getElementById('pending-stat');
const completedStat = document.getElementById('completed-stat');

// Initialize app
function init() {
    loadHabits();
    renderHabits();
    updateStats();
    
    // Event listeners
    form.addEventListener('submit', addHabit);
}

// Load habits from localStorage (Persistent storage)
function loadHabits() {
    const saved = localStorage.getItem('habitKeeper_data');
    if (saved) {
        try {
            habits = JSON.parse(saved);
        } catch (e) {
            console.error("Error parsing habits data", e);
            habits = [];
        }
    }
}

// Save habits to localStorage
function saveHabits() {
    localStorage.setItem('habitKeeper_data', JSON.stringify(habits));
    updateStats();
}

// Add a new habit
function addHabit(e) {
    e.preventDefault();
    
    const text = input.value.trim();
    if (!text) return;
    
    const newHabit = {
        id: Date.now().toString(),
        name: text,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    habits.unshift(newHabit); // Add to beginning
    saveHabits();
    
    input.value = '';
    renderHabits();
}

// Toggle habit completion status
function toggleHabit(id) {
    habits = habits.map(habit => {
        if (habit.id === id) {
            return { ...habit, completed: !habit.completed };
        }
        return habit;
    });
    
    saveHabits();
    renderHabits();
}

// Delete a habit
function deleteHabit(id) {
    // Find item element for animation before removing from state
    const itemEl = document.getElementById(`habit-${id}`);
    if (itemEl) {
        itemEl.classList.add('removing');
        
        // Wait for animation to finish before actual removal
        setTimeout(() => {
            habits = habits.filter(h => h.id !== id);
            saveHabits();
            renderHabits();
        }, 350); // Match this with CSS animation duration
    } else {
        habits = habits.filter(h => h.id !== id);
        saveHabits();
        renderHabits();
    }
}

// Update statistics counters
function updateStats() {
    const total = habits.length;
    const completed = habits.filter(h => h.completed).length;
    const pending = total - completed;
    
    // Animate numbers
    animateValue(totalStat, parseInt(totalStat.innerText) || 0, total, 500);
    animateValue(completedStat, parseInt(completedStat.innerText) || 0, completed, 500);
    animateValue(pendingStat, parseInt(pendingStat.innerText) || 0, pending, 500);
}

// Simple number animation
function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Render the habit list to the DOM
function renderHabits() {
    habitList.innerHTML = '';
    
    if (habits.length === 0) {
        emptyState.classList.add('visible');
    } else {
        emptyState.classList.remove('visible');
        
        habits.forEach(habit => {
            const li = document.createElement('li');
            li.className = `habit-item ${habit.completed ? 'completed' : ''}`;
            li.id = `habit-${habit.id}`;
            
            li.innerHTML = `
                <div class="habit-content">
                    <div class="checkbox-container ${habit.completed ? 'checked' : ''}" onclick="toggleHabit('${habit.id}')" role="button" aria-label="Toggle completion">
                        <svg viewBox="0 0 24 24">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    </div>
                    <span class="habit-name">${escapeHtml(habit.name)}</span>
                </div>
                <button class="delete-btn" onclick="deleteHabit('${habit.id}')" aria-label="Delete habit" title="Delete Habit">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                </button>
            `;
            
            habitList.appendChild(li);
        });
    }
}

// Utility to escape HTML and prevent XSS
function escapeHtml(unsafe) {
    return unsafe
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
}

// Run app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
