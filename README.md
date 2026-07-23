# 💬 Sara7a App

A RESTful API inspired by the Sara7a platform that allows users to receive anonymous messages securely. The application provides authentication, profile management, anonymous messaging, image uploads, and role-based authorization while following a modular architecture.

---

## 🚀 Features

### Authentication
- User Registration
- User Login
- Google Social Login
- Email Confirmation
- JWT Authentication
- Access & Refresh Tokens
- Logout (Token Revocation)
- Forgot Password
- Reset Password

### User Management
- List All Users
- Update Profile Information
- Upload Profile Image
- Upload Multiple Cover Images
- Freeze Account
- Restore Account

### Anonymous Messages
- Send Anonymous Messages
- Retrieve Received Messages

### Security
- Password Hashing with bcrypt
- JWT Authentication & Authorization
- Role-Based Access Control
- Request Validation using Joi
- Global Error Handling
- Secure File Upload Validation
- RSA-based Token Signing

---

## 🛠️ Tech Stack

- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- Joi
- Nodemailer
- Multer
- Cloudinary
- Google OAuth
- Postman

---

## 📁 Folder Structure

```text
src/
├── DB/
│   ├── Models/
│   │   ├── message.model.js
│   │   ├── token.model.js
│   │   └── user.model.js
│   ├── connection.js
│   └── dbService.js
│
├── Middlewares/
│   ├── auth.middleware.js
│   ├── validateMagicNumber.js
│   └── validation.middleware.js
│
├── Modules/
│   ├── Auth/
│   │   ├── auth.controller.js
│   │   ├── auth.service.js
│   │   └── auth.validation.js
│   │
│   ├── Messages/
│   │   ├── message.controller.js
│   │   ├── message.service.js
│   │   └── message.validation.js
│   │
│   └── User/
│       ├── user.controller.js
│       ├── user.service.js
│       └── user.validation.js
│
├── Utils/
│   ├── Emails/
│   ├── Encryption/
│   ├── Events/
│   ├── Hashing/
│   ├── Logger/
│   ├── Multer/
│   ├── cors/
│   ├── tokens/
│   ├── globalErrorHandler.utils.js
│   └── successResponse.utils.js
│
├── logs/
│   ├── auth.log
│   ├── message.log
│   └── user.log
│
├── uploads/
│   └── User/
│
├── app.controller.js
└── index.js

package.json
package-lock.json
.gitignore
```

---

## 📌 API Endpoints

### Authentication

| Method | Endpoint |
|---------|----------|
| POST | `/auth/signup` |
| POST | `/auth/login` |
| PATCH | `/auth/confirm-email` |
| POST | `/auth/social-login` |
| POST | `/auth/revoke-token` |
| POST | `/auth/refresh-token` |
| PATCH | `/auth/forget-password` |
| PATCH | `/auth/reset-password` |

### Users

| Method | Endpoint |
|---------|----------|
| GET | `/user` |
| PATCH | `/user/update` |
| PATCH | `/user/profile-image` |
| PATCH | `/user/cover-image` |
| DELETE | `/user/:userId/freeze-account` |
| PATCH | `/user/:userId/restore-account` |

### Messages

| Method | Endpoint |
|---------|----------|
| POST | `/message/send-message/:receiverId` |
| GET | `/message/get-message` |

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/sara-abdelazizz/Sara7aApp
```

Navigate to the project directory:

```bash
cd sara7a-app
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=

DB_URI=

ACCESS_TOKEN_SECRET=
REFRESH_TOKEN_SECRET=

EMAIL=
EMAIL_PASSWORD=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

CLIENT_ID=
CLIENT_SECRET=
```

Run the development server:

```bash
npm run dev
```

---

## 🔐 Security

- JWT Authentication
- Access & Refresh Tokens
- Role-Based Authorization
- Password Hashing using bcrypt
- Request Validation with Joi
- Secure File Upload Validation
- Global Error Handling
- Environment Variables for Sensitive Data

---

## 🧪 Testing

The API was tested using **Postman** to ensure all endpoints function correctly.

---

## 👩‍💻 Author

**Sara Abdelaziz**

Backend Developer

---

## 📄 License

This project was developed for learning and portfolio purposes.
