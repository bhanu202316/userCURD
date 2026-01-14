## User Management 

Full‑stack **User Management** application with a Node/Express + MongoDB backend and a React (Vite) frontend.

### Tech Stack

- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Frontend**: React, Vite, Axios

### Core Features

- Create, read, update, and delete users
- Fields: **name**, **email**, **age**
- Validation: required fields, valid email, positive age
- Unique email enforced with a clear error message

### How to Run

**Backend**

- `cd backend`
- `npm install`
- Create `.env` with `MONGO_URI=your_connection_string`
- `npm run dev` (default: `http://localhost:5000`)

**Frontend**

- `cd frontend_user`
- `npm install`
- `npm run dev` (default: `http://localhost:5173`)

The frontend expects the backend API at `http://localhost:5000/api/users`.
