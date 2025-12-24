# Todo List App

A professional Todo List application built with vanilla JavaScript, HTML5, and Bootstrap. Manage your tasks with features like adding, editing, completing, deleting, and filtering todos. All data persists locally using localStorage.

## Features

### Core Features
**Add Tasks** - Add new tasks via input field (Enter key or button click)
**Mark as Completed** - Toggle completion with "Done" button (strikethrough + green background)
**Delete Todos** - Remove individual todos with "Delete" button
**Filter Views** - Filter by All, Active, or Completed todos
**Data Persistence** - Automatically saves to localStorage, persists across sessions

### Bonus Features
**Edit Todos** - Double-click any todo text to edit inline (contentEditable)
**Dark Mode** - Toggle between light and dark themes (preference saved)
**Clear All Completed** - Remove all completed todos with one click
**Statistics** - Shows completion count (e.g., "5/10 completed") using reduce

##  Technologies

 HTML5, CSS3, JavaScript (ES6+)
Bootstrap 5.3.0
LocalStorage API
Modern JS: Arrow functions, map/filter/reduce, spread operator, let/const

##  Files

```
├── index.html    # Main HTML with Bootstrap CDN and styles
├── script.js     # All JavaScript functionality
└── README.md     # This file
```

##  Usage

1. **Add Task**: Type and press Enter or click "Add Task"
2. **Complete**: Click "Done" button
3. **Edit**: Double-click on todo text
4. **Delete**: Click "Delete" button
5. **Filter**: Click All/Active/Completed buttons
6. **Dark Mode**: Click toggle button (top-right)
7. **Clear Completed**: Click "Clear Completed" button

##  Key Code Features

Uses `createElement` (not innerHTML) for DOM manipulation
Array methods: `map`, `filter`, `reduce`
Event handling: `addEventListener` for clicks, keypress, dblclick, blur
LocalStorage for persistence
Modern JavaScript practices (arrow functions, no var, spread operator)

##  Browser Support

Works on all modern browsers (Chrome, Firefox, Safari, Edge) that support ES6+ and localStorage.

##  Implementation Details

**Data Structure**: `{ id: Date.now(), text: string, completed: boolean }`

**LocalStorage**:
```javascript
// Save
localStorage.setItem('todos', JSON.stringify(todos));

// Load
todos = JSON.parse(localStorage.getItem('todos')) || [];
```

## Getting Started

1. Clone/download the repository
2. Open `index.html` in a web browser
3. Start managing your todos!

No installation or build process required.

## 🌐 Live Demo

🔗 **Live Demo**: [View on GitHub Pages](https://YOUR_USERNAME.github.io/js-todo-list-final/)

Hosted on GitHub Pages. Can also be hosted on Netlify, Vercel, or any static hosting service.

## Concepts Demonstrated

Variables & data types
Functions & closures (arrow functions)
Array methods (map, filter, reduce)
DOM manipulation (createElement, appendChild, querySelector)
Event handling (click, keypress, dblclick, blur)
LocalStorage API
Modern JavaScript (ES6+)

---

**Note**: This is a client-side only application. All data is stored in browser's localStorage. Clearing browser data will remove saved todos.
