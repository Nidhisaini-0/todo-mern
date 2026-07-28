
# MERN To-Do App

A full-stack To-Do application built using the MERN stack. Users can create, update, complete, and delete tasks through a simple and responsive interface.

## Features

- Add new tasks
- Edit existing tasks
- Mark tasks as completed
- Delete tasks
- Responsive UI
- REST API with Express.js
- MongoDB database integration

## Tech Stack

### Frontend
- React
- Vite
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```
todo-mern/
├── client/
├── server/
├── .gitignore
└── README.md
```

## Installation

### Clone the repository

```bash
git clone https://github.com/Nidhisaini-0/todo-mern.git
```

### Install dependencies

Frontend

```bash
cd client
npm install
```

Backend

```bash
cd ../server
npm install
```

### Configure Environment Variables

Create a `.env` file inside the `server` folder.

Example:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### Run the project

Backend

```bash
cd server
npm run dev
```

Frontend

```bash
cd client
npm run dev
```

## Author

Nidhi