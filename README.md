---------- Mini To-Do List App with Full CRUD Functionality ----------


Author: Japhet Roseller Sinfuego
Project Level: Advanced (Level 3)
Built With: React Native

---

Overview ---

This project is a Mini To-Do List app built using React Native and TypeScript. It provides full CRUD (Create, Read, Update, Delete) functionality, allowing users to manage tasks efficiently. Each task includes a unique ID, text content, completion status, and timestamp.

The app demonstrates modern React Native practices, including functional components, useState for state management, dynamic rendering with .map(), and a scrollable interface via <ScrollView>. The UI is designed to be clean, polished, and user-friendly, making it a professional example of a beginner-to-intermediate mobile app.

--- Features ---

Create: Add new tasks with an input field and “Add Task” button

Read: View all tasks in a scrollable, styled list

Update: Edit task text inline with a dedicated editing mode

Delete: Remove tasks with a confirmation prompt

Toggle Completion: Mark tasks as complete or incomplete

Task Stats: Displays total, completed, and pending task counts

Progress Indicator: Visualizes completion progress

Empty State: Displays a friendly message when no tasks exist

--- Usage ---

Add a Task: Enter text in the input field and press ＋ Add Task.

Edit a Task: Tap the ✏️ icon on a task to populate the input field for editing, then press 💾 Save Changes.

Cancel Editing: Press Cancel while editing to discard changes.

Delete a Task: Tap the 🗑️ icon and confirm deletion.

Toggle Completion: Tap the checkbox on the left to mark a task as completed or pending.

The app automatically updates the task list, stats, and progress bar in real time.

--- Code Highlights ---

State Management:

tasks array stores all tasks ({id, text, completed, createdAt})

inputText manages the current input value

editingId tracks which task is being edited

nextId auto-increments for new tasks

CRUD Functions:

addTask() – Adds a new task

saveEdit() – Updates an existing task

deleteTask() – Removes a task with confirmation

toggleComplete() – Toggles completion status

UI and UX:

Modern, card-style task rows

Rounded inputs and buttons with press states

Scrollable task list with keyboard handling

Stats bar showing total, completed, and pending tasks

Progress bar indicating task completion percentage

TypeScript Integration: Strong typing ensures each task has a unique structure and predictable behavior.

--- Future Improvements ---

Persist tasks using local storage or a backend database

Allow task reordering via drag-and-drop

Add categories or priorities for tasks

Integrate dark mode for better UX

--- Author ---

Japhet Roseller Sinfuego BSIS 3 - A BAD
