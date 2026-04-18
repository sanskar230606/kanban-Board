# Kanban Board

A simple and interactive Kanban Board built using HTML, CSS, and JavaScript. This project helps you manage tasks across three stages: **To Do**, **In Progress**, and **Completed**.

## Features

* Create new tasks with a title and description
* Drag and drop tasks between columns
* Persistent storage using localStorage
* Dynamic task count for each column
* Clean and minimal UI design
* Modal-based task creation

## Project Structure

```
.
├── index.html
├── style.css
├── script.js
└── README.md
```

## How It Works

* Tasks are created using the "Add Task" button
* Each task is rendered as a draggable card
* Tasks can be moved across columns via drag and drop
* Task data is stored in the browser's localStorage
* On page reload, tasks are restored from localStorage

## Technologies Used

* HTML5
* CSS3 (Flexbox for layout)
* Vanilla JavaScript (DOM manipulation and events)
* localStorage API

## Setup Instructions

1. Clone the repository or download the project files
2. Open the project folder
3. Run the application by opening `index.html` in your browser

Alternatively, you can use a local development server:

```
npx live-server
```

## Usage

1. Click on "Add Task"
2. Enter task title and description
3. Drag tasks between columns to update their status
4. Refresh the page to see data persistence in action

## Known Limitations

* No backend or database integration
* Tasks cannot be edited after creation
* Delete functionality may require implementation (if not added)

## Future Improvements

* Add task editing capability
* Implement delete functionality
* Add due dates and priority levels
* Improve UI responsiveness
* Add user authentication

## License

This project is open-source and free to use for learning and personal projects.
