# Social Media Web Application 💬

A responsive Social Media Web Application built with **Angular 21, TypeScript, and Tailwind CSS**, allowing users to interact with posts, manage their profiles, and engage with other users through a dynamic social platform.

## 🚀 Live Demo

https://socialapp-six-tau.vercel.app

## 📌 Features

### 🔐 Authentication
- User Registration and Login
- Change Password
- Form validation for authentication forms
- User session management
- Logout functionality

### 📰 News Feed
- Display posts in the timeline
- Create new posts
- Edit existing posts
- Delete posts
- Display post comments
- Add, edit, and delete comments

### 👤 Profile
- View user profiles
- Update profile picture

### 👥 User Discovery & Following
- Display the existing followers list
- Search for followers by name


### 📱 Responsive Design
- Responsive layouts for desktop, tablet, and mobile devices
- User-friendly interface with consistent styling

## ⚙️ Angular Features & Architecture

- Used TypeScript Interfaces to define data models and ensure type safety across the application.
- Implemented HTTP Interceptors for:
  - Global error handling.
  - Loading state management.
  - Automatically attaching authentication tokens to HTTP request headers.
- Implemented Route Guards to protect restricted routes based on authentication status.
- Used Angular Services to organize application logic and handle API communication.
- Integrated REST APIs to manage posts, comments, user profiles, and application data.

## 🛠️ Technologies Used

- Angular 21
- TypeScript
- Tailwind CSS
- HTML5
- RxJS
- REST API Integration
- Angular Routing
- Reactive Forms & Form Validation

## ⚙️ Installation & Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/FadiaSaied/socialApp.git
   ```

2. Navigate to the project directory:

   ```bash
   cd socialApp
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Run the development server:

   ```bash
   ng serve
   ```

5. Open `http://localhost:4200` in your browser.

---

*Built with Angular, TypeScript, and Tailwind CSS as part of my Front-End Development learning journey.*
