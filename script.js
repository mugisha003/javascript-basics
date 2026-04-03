// ==================== CALCULATOR FUNCTIONALITY ====================

// Calculator state management
const calculator = {
    currentValue: '0',
    previousValue: '',
    operator: null,
    waitingForOperand: false,
    
    // Initialize calculator
    init() {
        this.display = document.getElementById('calculator-display');
        this.attachEventListeners();
        this.attachKeyboardSupport();
    },
    
    // Attach click event listeners to calculator buttons
    attachEventListeners() {
        const buttons = document.querySelectorAll('.calc-btn');
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                const value = e.target.dataset.value;
                
                // Add visual feedback
                this.animateButton(e.target);
                
                // Handle different button actions
                switch(action) {
                    case 'number':
                        this.inputNumber(value);
                        break;
                    case 'operator':
                        this.inputOperator(value);
                        break;
                    case 'decimal':
                        this.inputDecimal();
                        break;
                    case 'clear':
                        this.clear();
                        break;
                    case 'delete':
                        this.delete();
                        break;
                    case 'equals':
                        this.calculate();
                        break;
                }
            });
        });
    },
    
    // Attach keyboard support for calculator
    attachKeyboardSupport() {
        document.addEventListener('keydown', (e) => {
            // Prevent default behavior for calculator keys
            if (this.isCalculatorKey(e.key)) {
                e.preventDefault();
                
                switch(e.key) {
                    case '0':
                    case '1':
                    case '2':
                    case '3':
                    case '4':
                    case '5':
                    case '6':
                    case '7':
                    case '8':
                    case '9':
                        this.inputNumber(e.key);
                        break;
                    case '+':
                    case '-':
                    case '*':
                    case '/':
                        this.inputOperator(e.key);
                        break;
                    case '.':
                    case ',':
                        this.inputDecimal();
                        break;
                    case 'Enter':
                    case '=':
                        this.calculate();
                        break;
                    case 'Escape':
                        this.clear();
                        break;
                    case 'Backspace':
                        this.delete();
                        break;
                }
            }
        });
    },
    
    // Check if key is a calculator key
    isCalculatorKey(key) {
        return /^[0-9+\-*/.,=EnterEscapeBackspace]$/.test(key);
    },
    
    // Handle number input
    inputNumber(num) {
        if (this.waitingForOperand) {
            this.currentValue = num;
            this.waitingForOperand = false;
        } else {
            this.currentValue = this.currentValue === '0' ? num : this.currentValue + num;
        }
        this.updateDisplay();
    },
    
    // Handle operator input
    inputOperator(nextOperator) {
        const inputValue = parseFloat(this.currentValue);
        
        if (this.previousValue === '') {
            this.previousValue = inputValue;
        } else if (this.operator) {
            const currentValue = parseFloat(this.currentValue);
            const newValue = this.performCalculation();
            
            this.currentValue = String(newValue);
            this.previousValue = newValue;
            this.updateDisplay();
        }
        
        this.waitingForOperand = true;
        this.operator = nextOperator;
    },
    
    // Handle decimal point input
    inputDecimal() {
        if (this.waitingForOperand) {
            this.currentValue = '0.';
            this.waitingForOperand = false;
        } else if (this.currentValue.indexOf('.') === -1) {
            this.currentValue += '.';
        }
        this.updateDisplay();
    },
    
    // Clear calculator
    clear() {
        this.currentValue = '0';
        this.previousValue = '';
        this.operator = null;
        this.waitingForOperand = false;
        this.updateDisplay();
    },
    
    // Delete last character
    delete() {
        if (this.currentValue.length > 1) {
            this.currentValue = this.currentValue.slice(0, -1);
        } else {
            this.currentValue = '0';
        }
        this.updateDisplay();
    },
    
    // Perform calculation
    calculate() {
        if (this.operator && this.previousValue !== '') {
            const inputValue = parseFloat(this.currentValue);
            const newValue = this.performCalculation();
            
            this.currentValue = String(newValue);
            this.previousValue = '';
            this.operator = null;
            this.waitingForOperand = true;
            this.updateDisplay();
        }
    },
    
    // Perform the actual calculation
    performCalculation() {
        const inputValue = parseFloat(this.currentValue);
        const previousValue = parseFloat(this.previousValue);
        
        switch(this.operator) {
            case '+':
                return previousValue + inputValue;
            case '-':
                return previousValue - inputValue;
            case '*':
                return previousValue * inputValue;
            case '/':
                // Handle division by zero
                if (inputValue === 0) {
                    this.showError('Cannot divide by zero');
                    return 0;
                }
                return previousValue / inputValue;
            default:
                return inputValue;
        }
    },
    
    // Update calculator display
    updateDisplay() {
        // Format large numbers and handle decimal places
        let displayValue = this.currentValue;
        
        // Convert to number and back to string to remove trailing zeros
        if (displayValue.includes('.')) {
            displayValue = parseFloat(displayValue).toString();
        }
        
        // Handle very large numbers
        if (parseFloat(displayValue) > 999999999) {
            displayValue = parseFloat(displayValue).toExponential(6);
        }
        
        this.display.textContent = displayValue;
    },
    
    // Show error message
    showError(message) {
        this.display.textContent = message;
        setTimeout(() => {
            this.clear();
        }, 2000);
    },
    
    // Animate button press
    animateButton(button) {
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 100);
    }
};

// ==================== TODO LIST FUNCTIONALITY ====================

// Todo list state management
const todoList = {
    todos: [],
    filter: 'all',
    
    // Initialize todo list
    init() {
        this.todoForm = document.getElementById('todo-form');
        this.todoInput = document.getElementById('todo-input');
        this.todoListContainer = document.getElementById('todo-list');
        this.taskCounter = document.getElementById('active-count');
        
        this.loadTodos();
        this.attachEventListeners();
        this.render();
        
        // Restore filter button states
        this.restoreFilterButtons();
    },
    
    // Attach event listeners
    attachEventListeners() {
        // Form submission
        this.todoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTodo();
        });
        
        // Filter buttons
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
                this.updateFilterButtons(e.target);
            });
        });
    },
    
    // Load todos from localStorage
    loadTodos() {
        const savedTodos = localStorage.getItem('todos');
        if (savedTodos) {
            this.todos = JSON.parse(savedTodos);
        }
        
        // Load filter state from localStorage
        const savedFilter = localStorage.getItem('todoFilter');
        if (savedFilter) {
            this.filter = savedFilter;
        }
    },
    
    // Save todos to localStorage
    saveTodos() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
        // Also save the filter state
        localStorage.setItem('todoFilter', this.filter);
    },
    
    // Add new todo
    addTodo() {
        const text = this.todoInput.value.trim();
        if (text === '') return;
        
        const newTodo = {
            id: Date.now().toString(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };
        
        this.todos.unshift(newTodo);
        this.todoInput.value = '';
        this.saveTodos();
        this.render();
        
        // Focus back to input for continuous adding
        this.todoInput.focus();
    },
    
    // Toggle todo completion
    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveTodos();
            this.render();
        }
    },
    
    // Delete todo
    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.saveTodos();
        this.render();
    },
    
    // Set filter
    setFilter(filter) {
        this.filter = filter;
        this.saveTodos(); // Save filter state
        this.render();
    },
    
    // Update filter button styles
    updateFilterButtons(activeButton) {
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(button => {
            button.classList.remove('bg-blue-500', 'text-white');
            button.classList.add('bg-gray-200', 'text-gray-700');
        });
        
        activeButton.classList.remove('bg-gray-200', 'text-gray-700');
        activeButton.classList.add('bg-blue-500', 'text-white');
    },
    
    // Restore filter button states based on saved filter
    restoreFilterButtons() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(button => {
            const filterValue = button.dataset.filter;
            if (filterValue === this.filter) {
                this.updateFilterButtons(button);
            }
        });
    },
    
    // Get filtered todos
    getFilteredTodos() {
        switch(this.filter) {
            case 'active':
                return this.todos.filter(todo => !todo.completed);
            case 'completed':
                return this.todos.filter(todo => todo.completed);
            default:
                return this.todos;
        }
    },
    
    // Render todo list
    render() {
        const filteredTodos = this.getFilteredTodos();
        
        // Clear current list
        this.todoListContainer.innerHTML = '';
        
        // Show message if no todos
        if (filteredTodos.length === 0) {
            const emptyMessage = document.createElement('div');
            emptyMessage.className = 'text-center py-8 text-gray-500';
            emptyMessage.innerHTML = `
                <svg class="w-12 h-12 mx-auto mb-2 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                <p>No tasks found</p>
            `;
            this.todoListContainer.appendChild(emptyMessage);
        } else {
            // Render each todo
            filteredTodos.forEach(todo => {
                const todoElement = this.createTodoElement(todo);
                this.todoListContainer.appendChild(todoElement);
            });
        }
        
        // Update counter
        this.updateCounter();
    },
    
    // Create todo element
    createTodoElement(todo) {
        const todoDiv = document.createElement('div');
        todoDiv.className = `flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 animate-slide-in ${
            todo.completed 
                ? 'bg-gray-50 border-gray-200' 
                : 'bg-white border-gray-300 hover:border-blue-300 hover:shadow-sm'
        }`;
        
        todoDiv.innerHTML = `
            <input 
                type="checkbox" 
                ${todo.completed ? 'checked' : ''} 
                class="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                data-id="${todo.id}"
                data-action="toggle"
            >
            <span class="flex-1 ${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'} transition-all duration-200">
                ${this.escapeHtml(todo.text)}
            </span>
            <button 
                class="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded-md transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1"
                data-id="${todo.id}"
                data-action="delete"
            >
                Delete
            </button>
        `;
        
        // Add event listeners
        const checkbox = todoDiv.querySelector('[data-action="toggle"]');
        const deleteBtn = todoDiv.querySelector('[data-action="delete"]');
        
        checkbox.addEventListener('change', () => this.toggleTodo(todo.id));
        deleteBtn.addEventListener('click', () => this.deleteTodo(todo.id));
        
        return todoDiv;
    },
    
    // Update task counter
    updateCounter() {
        const activeTodos = this.todos.filter(todo => !todo.completed);
        this.taskCounter.textContent = activeTodos.length;
    },
    
    // Escape HTML to prevent XSS
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};

// ==================== INITIALIZATION ====================

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 JavaScript Learning Project initialized!');
    
    // Initialize calculator
    calculator.init();
    
    // Initialize todo list
    todoList.init();
    
    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    console.log('✅ All components initialized successfully!');
});

// ==================== UTILITY FUNCTIONS ====================

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}
