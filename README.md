# Angular Task Tracker

A responsive task management application built with Angular. This project allows users to organise daily tasks, track completion status, and manage their to-do list through a clean and intuitive interface.

## Features

- **Add Tasks:** Create new tasks with input validation.
- **Complete Tasks:** Mark tasks as completed or pending.
- **Delete Tasks:** Remove individual tasks.
- **Search Tasks:** Filter tasks by title.
- **Clear Completed:** Remove all completed tasks at once.
- **Local Storage:** Persist tasks across browser refreshes.
- **Responsive Design:** Adapted for desktop and mobile screens.

## Screenshots

### 1. Empty State
Displays the application when no tasks have been added.

![Empty State](screenshots/empty-state.png)

### 2. Empty Alert
Shows the validation message when attempting to add a task without entering a title.

![Empty Alert](screenshots/empty-alert.png)

### 3. Task List
Displays the overall task management interface with pending and completed tasks.

![Task List](screenshots/task-list.png)

### 4. Pending Tasks
Shows the pending tasks section and its task management controls.

![Pending Tasks](screenshots/pending-tasks.png)

### 5. Search Functionality
Demonstrates filtering tasks based on the entered search keyword.

![Search Functionality](screenshots/search-functionality.png)

## Technologies Used

- Angular
- TypeScript
- HTML5
- CSS3
- Bootstrap 5
- Bootstrap Icons
- Browser Local Storage

## Getting Started

### Prerequisites

- Node.js
- npm
- Angular CLI

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/DurgaNagaMalleswari-Devarapalli/angular-task-tracker.git
   ```

2. Navigate to the project directory:

   ```bash
   cd angular-task-tracker
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   ng serve
   ```

5. Open your browser at `http://localhost:4200/`.

## What I Learned

- Building standalone Angular components.
- Working with TypeScript interfaces.
- Managing reactive UI state using Angular Signals.
- Using computed signals for filtering tasks.
- Implementing CRUD operations.
- Using Angular services for application logic and Local Storage.
- Creating responsive layouts.

## Future Improvements

- Edit existing tasks.
- Add task categories and priority levels.
- Add due dates and sorting options.
- Introduce automated unit tests.

---

**Developed as a frontend portfolio project.**