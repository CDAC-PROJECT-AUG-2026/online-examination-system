# Online Examination System

An Online Examination System developed as a team project during the CDAC PG-DAC course. The application aims to provide a platform where students can attempt online examinations, teachers can create and manage exams, and administrators can manage users and monitor the system.

## Project Overview

The system has three main roles:

- **Student:** Register, log in, view available exams, attempt examinations and check results.
- **Teacher:** Create and manage exams, maintain a question bank and evaluate submissions.
- **Admin:** Manage students and teachers and monitor examination activities.

## Technologies Used

### Frontend
- React.js
- JavaScript
- Bootstrap
- React Router
- HTML5
- CSS3

### Backend (Planned)
- Java
- Spring Boot
- REST APIs

### Database (Planned)
- Microsoft SQL Server

## Main Features

### Student
- Student registration and login.
- View available examinations.
- Attempt online examinations.
- Submit answers.
- View examination results.

### Teacher
- Teacher registration and login.
- Create and manage examinations.
- Add and manage questions in the question bank.
- Evaluate student submissions.
- Manage examination results.

### Admin
- Admin login.
- Manage student and teacher accounts.
- Monitor examinations and system activities.

### Examination Security (Planned)
- Camera permission and preview.
- Full-screen examination mode.
- Monitor tab switching and window visibility changes.
- Record examination warnings and violations.

## Project Structure

```text
online-examination-system/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── routes/
│   │   ├── services/
│   │   └── styles/
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/CDAC-PROJECT-AUG-2026/online-examination-system.git
```

2. Navigate to the project directory:

```bash
cd online-examination-system
```

3. Navigate to the frontend directory:

```bash
cd frontend
```

4. Install dependencies:

```bash
npm install
```

5. Start the development server:

```bash
npm run dev
```

6. Open the URL displayed in the terminal, usually:

```text
http://localhost:5173/
```

## Git Collaboration Workflow

The project follows a branch-based development workflow.

- `main` – Stable project code.
- `develop` – Integration branch for completed features.
- `feature/*` – Individual
