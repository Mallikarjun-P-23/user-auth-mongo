
# 🔐 Modern Login & Registration System

A sleek, modern authentication system built with **Node.js**, **Express.js**, and **MongoDB**. Features a stunning **black and purple** UI design with advanced user management capabilities.

## ✨ Features

### 🎨 **Modern UI Design**
- **Black background** with **purple accent** theme
- **Glassmorphism** effects with backdrop blur
- **Animated elements** including floating particles and glowing borders
- **Responsive design** that works on all devices
- **Smooth animations** and hover effects


### 🔒 **Authentication System**
- **User Registration** with password validation (minimum 7 characters)
- **Secure Login** with username/password verification
- **User Profile Display** showing account information
- **Duplicate User Prevention** during registration
- **Enhanced Error Handling** with user-friendly messages

### 👤 **User Profile Features**
- **Personalized Profile Page** with user avatar
- **Account Information Display** (username, join date, status)
- **Activity Statistics** and account metrics
- **Dashboard Navigation** with logout functionality

### 🚀 **Technical Features**
- **Real-time Password Strength Indicator**
- **Form Validation** (client-side and server-side)
- **Error Handling** with animated error messages
- **Session Management** and user state persistence
- **MongoDB Integration** for data storage

## 🛠️ Installation & Setup

### Prerequisites
- **Node.js** (v14 or higher)
- **MongoDB** (running locally or MongoDB Atlas)
- **Git** (for cloning)

### 1. Clone the Repository
```bash
git clone https://github.com/YourUsername/Login-RegistrationForm-MongoDB.git
cd Login-RegistrationForm-MongoDB
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up MongoDB Database
Open **MongoDB Compass** and create a new database:
```
Database Name: LoginSignup
Collection Name: logincollections
```

### 4. Start the Server
```bash
# Using nodemon (recommended for development)
npx nodemon src/index.js

# Or using node
node src/index.js
```

### 5. Access the Application
Open your browser and navigate to:
```
http://localhost:3000/
```

## 📁 Project Structure

```

├── src/
│   ├── index.js          # Main Express server
│   └── mongodb.js        # MongoDB connection & schema
├── templates/
│   ├── login.hbs         # Login page template
│   ├── signup.hbs        # Registration page template
│   ├── profile.hbs       # User profile page
│   └── home.hbs          # Welcome/success page
├── package.json          # Dependencies & scripts
└── README.md            # Project documentation
```

## 🎯 Usage Guide

### 🔐 **Creating an Account**
1. Visit `http://localhost:3000/signup`
2. Enter a **unique username**
3. Create a **password** (minimum 7 characters)
4. Watch the **real-time password strength indicator**
5. Click **"Create Account"**

### 🔑 **Logging In**
1. Visit `http://localhost:3000/login` (or the homepage)
2. Enter your **username** and **password**
3. Click **"Sign In"**
4. You'll be redirected to your **personalized profile page**

### 👤 **Profile Features**
After logging in, you'll see:
- **User Avatar** with your initial
- **Account Information** (username, join date, status)
- **Activity Statistics**
- **Navigation options** (Dashboard, Logout)


## 🔧 Technical Stack

### **Backend**
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

### **Frontend**
- **Handlebars (HBS)** - Template engine
- **CSS3** - Styling with modern features
- **JavaScript (ES6+)** - Client-side functionality

### **Development Tools**
- **Nodemon** - Auto-restart development server
- **MongoDB Compass** - Database GUI



## 🚀 Future Enhancements

- [ ] **Password Encryption** with bcrypt
- [ ] **JWT Authentication** for sessions
- [ ] **Email Verification** for new accounts
- [ ] **Password Reset** functionality
- [ ] **Social Login** (Google, GitHub)
- [ ] **User Role Management**
- [ ] **Activity Logging**
- [ ] **Dark/Light Theme Toggle**

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Error:**
```bash
# Make sure MongoDB is running
brew services start mongodb-community
```

**Port Already in Use:**
```bash
# Kill process using port 3000
lsof -ti:3000 | xargs kill -9
```

**Dependencies Error:**
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 📄 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Login page (homepage) |
| GET | `/signup` | Registration page |
| POST | `/signup` | Create new user account |
| POST | `/login` | Authenticate user |
| GET | `/dashboard` | User dashboard |
| GET | `/logout` | Logout and redirect |



## 📜 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.


## Languages & Tools Used:
<p align="left"> 

<a href="https://www.w3.org/html/" target="_blank" rel="noreferrer"> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="html5" width="40" height="40"/> </a> <a href="https://www.w3schools.com/css/" target="_blank" rel="noreferrer"> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="css3" width="40" height="40"/> </a>  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank" rel="noreferrer"> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="javascript" width="40" height="40"/> </a>
<a href="https://www.mongodb.com/" target="_blank" rel="noreferrer"> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="mongodb" width="40" height="40"/> </a>
<a href="https://expressjs.com/" target="_blank" rel="noreferrer"> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" alt="expressjs" width="40" height="40"/> </a>
<a href="https://nodejs.org/" target="_blank" rel="noreferrer"> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="nodejs" width="40" height="40"/> </a>

</p>

### 🌟 **Star this repository if you found it helpful!**

**Built with ❤️ and ☕ by the development team**