# Workspace Reservation System (SPA)

A lightweight Single Page Application (SPA) designed for managing office workspace bookings. This project features a clean, minimalist UI built with **Vanilla JavaScript** and **Tailwind CSS**, utilizing a **JSON Server** as a RESTful API backend.

## 🚀 Key Features

### User Capabilities
* **Secure Authentication**: Login system with session persistence using `localStorage`.
* **Workspace Booking**: Simple form to reserve specific rooms or offices with date and time validation.
* **Personal Dashboard**: Users can view and delete their own pending or approved reservations.

### Admin Capabilities
* **Global Overview**: Administrators can view every reservation made across the system.
* **Request Management**: Full authority to **Approve**, **Reject**, or **Edit** existing reservations in real-time.
* **System Cleanup**: Ability to delete any record from the database.

## 🛠️ Tech Stack

* **Frontend**: Vanilla JavaScript (ES6+), Tailwind CSS (for minimalist styling).
* **Build Tool**: Vite.
* **Backend Simulation**: JSON Server (REST API).
* **Architecture**: MVC-inspired modular layout (Views, Controllers, Services, and Components).
* **Environment**: Developed and optimized on **Linux Mint**.

## 📁 Project Structure

```
src
├── assets
├── components
│   └── Sidebar.js
├── controllers
│   └── login.controller.js
├── router
│   └── router.js
├── views
│   ├── loginView.js
│   ├── homeView.js
│   └── notFound.js
├── utils.js
├── main.js
└── style.css
```


⚙️ Installation & Setup

    Clone the repository:
    Bash

    git clone <your-repo-link>

    Install dependencies:
    Bash

    npm install

    Run the development environment:
    This command starts the Vite development server and the JSON Server backend concurrently.
    Bash

    npm run dev

    Troubleshooting Note (Linux Users): If you encounter an EADDRINUSE error on port 3001, you can free up the port by running:
    Bash

    kill -9 $(lsof -t -i:3001)

    Database Configuration:
    The application communicates with a local db.json file located in the root directory. This file acts as the primary data store for users, bookings, and available spaces.

# License

This project was developed as a technical evaluation assignment for the Fullstack Web Development program.