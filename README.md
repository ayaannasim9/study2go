# Study2Go

Study2Go is a productivity and learning web application designed to help students organize study materials, manage sessions, and improve focus through features like a study timer, login system, and structured sub-pages.

---

## Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the App](#running-the-app)
- [Contributing](#contributing)
- [License](#license)

---

## Features
- **User Authentication**: Login and account management system.
- **Study Timer**: Built-in timer to track study sessions.
- **Dashboard & Pages**: Organized sub-pages for content navigation.
- **Backend API**: Server-side logic for data persistence.
- **Responsive UI**: Frontend views optimized for different devices.

---

## Tech Stack
- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js/Express (in `backend/`)
- **Database:** (likely MongoDB or similar, configure in backend)
- **Other Tools:** Session handling, modular routing

---

## Project Structure
```
study2go/
├─ backend/        # Backend server logic (Express routes, DB models, APIs)
├─ home/           # Homepage UI
├─ login/          # Login & authentication pages
├─ sub_pages/      # Additional user pages
├─ timer/          # Study timer component
├─ .gitignore
└─ README.md
```

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS recommended)
- A database (e.g., MongoDB) if required by backend

### Installation
```bash
# Clone the repository
git clone https://github.com/ayaannasim9/study2go.git
cd study2go

# Navigate to backend and install dependencies
cd backend
npm install
```

### Running the App
```bash
# Start backend server
npm start

# Access frontend by opening index.html files from home/, login/, or sub_pages/
```
By default the backend should run at `http://localhost:3000`.

---

## Contributing
Contributions are welcome! Feel free to fork the repo, open issues, and submit pull requests.

---

## License
This project is licensed under the MIT License. See `LICENSE` for details.
