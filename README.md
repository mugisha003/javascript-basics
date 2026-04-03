# My JavaScript Project - Mugisha Denis

**Name:** Mugisha Denis  
**Student ID:** 25RP01154  
**Lecturer:** Nyonshuti Yves  
**School:** RP Tumba College - Front End Development  
**Project:** JavaScript Fundamentals Assignment

This is my JavaScript learning project! I built a calculator and todo list to practice what I learned in class. It was challenging but I learned a lot about how JavaScript works.

## 📸 My Project in Action

Here are some screenshots showing what I built:

### Main Interface
![Main Project Interface](./screenshots/1.png)

### Calculator Working
![Calculator Feature](./screenshots/2.png)

### Todo List in Action  
![Todo List Feature](./screenshots/3.png)
*The calculator actually works! You can use keyboard or click buttons*

---

## 🎯 What My Project Does

### Calculator
I made a calculator that can:
- Add, subtract, multiply, and divide
- Show results as you type
- Handle keyboard input (this was tricky to figure out)
- Clear everything with the C button
- Delete last number with backspace
- Doesn't crash when you divide by zero (took me a while to fix this)

### Todo List
The todo list can:
- Add new tasks
- Mark tasks as complete
- Delete tasks you don't need
- Filter tasks (all, active, completed)
- Save your tasks so they don't disappear when you refresh
- Shows how many tasks are left to do

## 💾 How I Made the Todo List Save Data

This was the hardest part! I learned about localStorage to save the todos.

### What is localStorage?
It's a way to save data in the browser so it stays even after you close the page.

### How I did it:
```javascript
// Save todos to localStorage
saveTodos() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
    localStorage.setItem('todoFilter', this.filter);
}

// Load todos from localStorage
loadTodos() {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
        this.todos = JSON.parse(savedTodos);
    }
    
    const savedFilter = localStorage.getItem('todoFilter');
    if (savedFilter) {
        this.filter = savedFilter;
    }
}
```

### What I learned:
- localStorage saves data as strings, so I had to use JSON.stringify and JSON.parse
- I save both the todos AND the filter so when you refresh, it remembers what you were looking at
- It only works in the same browser, not across different browsers

## 🛠️ What I Used

- **HTML5** - For the page structure
- **Tailwind CSS** - To make it look nice (I'm still learning CSS)
- **JavaScript** - All the functionality, no frameworks
- **LocalStorage** - To save the todo data

## 🚀 How to Run My Project

1. Download the files
2. Open `index.html` in your browser
3. That's it! It should work right away

## 📁 Project Files

```
javascript-project/
├── index.html          # The main page
├── script.js           # All my JavaScript code
├── README.md           # This file
└── screenshots/        # Screenshots of my project
```

## 🎯 What I Learned

### JavaScript Basics
- Variables and functions
- Arrays and objects
- If/else statements
- Loops
- Event handling (clicks, keyboard)

### Hard Stuff I Figured Out
- DOM manipulation (creating and changing HTML elements)
- localStorage for saving data
- Event delegation (this was confusing at first)
- Error handling (so things don't break)
- Making the calculator work with keyboard

### Things That Were Tricky
- Getting the calculator to show the right results
- Making the todo list save and load data
- Making sure the filter buttons work correctly
- Keyboard support for the calculator
- Making it look good on mobile phones

## 💡 Some Code I'm Proud Of

### Calculator Buttons
```javascript
// This makes the calculator buttons work
attachEventListeners() {
    const buttons = document.querySelectorAll('.calc-btn');
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            const action = e.target.dataset.action;
            const value = e.target.dataset.value;
            
            // Add little animation when you click
            this.animateButton(e.target);
            
            // Do the calculator stuff
            this.handleAction(action, value);
        });
    });
}
```

### Todo List Save/Load
```javascript
// Save todos so they don't disappear
saveTodos() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
    localStorage.setItem('todoFilter', this.filter);
}

// Load todos when page opens
loadTodos() {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
        this.todos = JSON.parse(savedTodos);
    }
    
    const savedFilter = localStorage.getItem('todoFilter');
    if (savedFilter) {
        this.filter = savedFilter;
        this.updateFilterButtons();
    }
}
```

## 🐛 Problems I Had

### Calculator Issues
- Sometimes the display showed weird numbers
- Division by zero crashed everything
- Keyboard support was confusing to implement

### Todo List Issues  
- Todos disappeared when I refreshed the page
- Filter buttons didn't show the right color
- Sometimes the counter was wrong

### How I Fixed Them
- Used parseInt() for calculator numbers
- Added try/catch for division by zero
- Learned about localStorage and JSON
- Double-checked my logic for the filter

## 📚 Things That Helped Me Learn

- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [JavaScript.info](https://javascript.info/)
- [W3Schools](https://www.w3schools.com/js/)
- Asking my lecturer for help when I was stuck
- Trying things and seeing what works

## 🤝 If You Want to Help

If you see something that could be better:
- Tell me what I could improve
- Show me better ways to write the code
- Help me understand what I'm doing wrong

## 📄 License

This project is for learning, so you can use it to help you learn too!

## 🙏 Thank You

- **My lecturer Nyonshuti Yves** - for teaching me JavaScript
- **RP Tumba College** - for giving me this opportunity to learn
- **Online tutorials** - for helping when I was stuck
- **My classmates** - for helping me debug problems

---

## 🎉 What I Think About This Project

This project was really hard but I learned so much! At first I didn't think I could build a calculator that actually works, but I did it. The todo list was even harder because I had to learn about localStorage.

Sometimes I got really frustrated when things didn't work, but I kept trying and eventually figured it out. I think that's what programming is like - you try something, it doesn't work, you try again, and eventually it works!

I'm proud of what I built, even though it's not perfect. I know there are probably better ways to write some of this code, but this is my first real JavaScript project and I learned a lot.

**If you're learning JavaScript too, don't give up! It gets easier.** 🚀

---

*Made by Mugisha Denis for my JavaScript class*
