# Seeded User Credentials

The database has been pre-populated with the following test users. Use these credentials to test the login functionality:

## User Accounts

### User 1
- **Email:** john@example.com
- **Password:** Password123
- **Role:** User
- **Name:** John Doe

### User 2
- **Email:** jane@example.com
- **Password:** Password456
- **Role:** User
- **Name:** Jane Smith

## Admin Account

### Admin User
- **Email:** admin@example.com
- **Password:** Admin@123
- **Role:** Admin
- **Admin Key:** admin-secret-key-change-in-production

---

## How to Use

### User Login
1. Navigate to http://localhost:3000/login/user
2. Enter email: `john@example.com`
3. Enter password: `Password123`
4. Click Login

### Admin Login
1. Navigate to http://localhost:3000/login/admin
2. Enter email: `admin@example.com`
3. Enter password: `Admin@123`
4. Enter admin key: `admin-secret-key-change-in-production`
5. Click Admin Login

### Create New Account
1. Navigate to http://localhost:3000/signup
2. Fill in the signup form with:
   - Name: (your name)
   - Email: (your email)
   - Password: (must be at least 6 chars with uppercase, lowercase, and number)
   - Confirm Password
3. Click Sign Up

---

## Database Reset

To reset the users in the database, run:
```bash
cd backend
node seedUsers.js
```

This will clear all existing users and re-populate with the seeded credentials above.
