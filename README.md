# Payment Intent Frontend

A React-based frontend application for a Payment Intent Management System. The application provides secure authentication, role-based dashboards, and payment management functionality for both users and administrators.

## Features

### Authentication
- User login using JWT authentication
- Persistent login using Local Storage
- Automatic logout functionality
- Protected routes

### User Dashboard
- View personal profile
- View personal transactions
- Initiate a new payment
- Verify payment status
- Payment status badges

### Admin Dashboard
- View all registered users
- View all transactions
- Filter transactions by status
- Deactivate users

### Payment Flow
- Initiate payment
- Generate transaction request
- Verify payment
- Real-time transaction status update

## Tech Stack

- React
- Vite
- React Router DOM
- Axios
- CSS

## Project Structure

```
src
│
├── api
│   ├── services
│   │   ├── authService.js
│   │   ├── paymentService.js
│   │   └── adminService.js
│   └── axios.js
│
├── components
│   ├── Navbar.jsx
│   ├── PaymentModal.jsx
│   ├── Loader.jsx
│   ├── StatusBadge.jsx
│   └── TransactionTable.jsx
│
├── pages
│   ├── Login.jsx
│   ├── UserDashboard.jsx
│   └── AdminDashboard.jsx
│
├── routes
│   └── ProtectedRoute.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Navigate to the project

```bash
cd payment_intent_frontend
```

Install dependencies

```bash
npm install
```


## Authentication

The application uses JWT authentication.

After successful login:

- JWT token is stored in Local Storage
- User details are stored in Local Storage
- Axios Interceptor automatically attaches the Authorization token to every request.

## Routing

| Route | Description |
|--------|-------------|
| /login | Login Page |
| /dashboard | User Dashboard |
| /admin | Admin Dashboard |

Protected routes prevent unauthorized users from accessing dashboard pages.

## API Integration

The frontend communicates with the backend using Axios.

Main APIs include:

- Login
- Get Current User
- Initiate Payment
- Verify Payment
- Get User Transactions
- Get All Users (Admin)
- Get All Transactions (Admin)
- Deactivate User (Admin)

## Role-Based Access

### User
- Login
- View profile
- View own transactions
- Initiate payment
- Verify payment

### Admin
- View all users
- View all transactions
- Filter transactions
- Deactivate users

## Future Improvements

- Pagination
- Search and filtering
- Toast notifications
- Dark mode
- Unit testing
- Responsive UI improvements

## Author

**Rajat Sharma**
