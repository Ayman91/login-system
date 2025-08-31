# 🔐 Login & Signup System

A clean and secure front-end login and user authentication system built with vanilla JavaScript, HTML, and Bootstrap. This project demonstrates client-side form validation, local storage manipulation, and a multi-page user flow—all without a backend.

## 🌟 Features

- **User Registration (Sign Up)**

  - Robust form validation for all fields.
  - First name must be at least 4 characters.
  - Email must be in a valid format.
  - Password must be strong (min. 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special character).
  - Passwords must match.
  - Checks for existing email addresses to prevent duplicate accounts.

- **User Login (Sign In)**

  - Validates user credentials against stored data.
  - Provides visual feedback for incorrect emails or passwords.
  - Simulates a login process with a loading spinner.

- **User Session Management**

  - Maintains user sessions using browser's LocalStorage.
  - Welcomes the user by name on the welcome page.
  - Secure logout functionality with a confirmation dialog.

- **User Experience**
  - Toggle password visibility for easier typing.
  - Responsive design powered by Bootstrap.
  - Informative alert messages and success notifications.

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6 Modules)
- **Styling & UI:** [Bootstrap](https://getbootstrap.com/)
- **Icons:** contains all needed fonts.
- **Data Persistence:** Browser LocalStorage

## 📁 Project Structure

```markdown
Login-System/
├── js/
│ ├── elements.js # Centralized DOM element references
│ ├── validation.js # Core validation functions (email, password, etc.)
│ ├── signup.js # Handles signup page logic and form submission
│ ├── login.js # Handles login page logic and authentication
│ ├── welcome.js # Manages the welcome page and logout
│ └── bootstrap.bundle.min.js # Bootstrap's JavaScript
├── webfonts/ # Contains all needed fonts
├── login.html # User login page
├── signup.html # User registration page
├── welcome.html # page shown after successful login
```

## 🚀 How to Use

1.  **Clone or Download the repository.**

    ```bash
    git clone https://github.com/Ayman91/smartLogin.git
    cd Login-System
    ```

2.  **Run it locally:**
    Since it uses ES6 modules, you cannot just open the HTML files directly in your browser (`file://` protocol causes CORS errors). You need to serve the files with a local server.

    **Easiest way: Use Live Server in VSCode**

    - Install the "Live Server" extension.
    - Right-click on `login.html` or `signup.html` and select "Open with Live Server".

3.  **Test the application:**
    - Navigate to the **Sign Up** page to create a new account.
    - Use your new credentials to **Log In**.
    - You will be redirected to the **Welcome** page.
    - Click **Logout** to end your session.

## 🔐 Validation Rules

- **First Name:** Minimum 4 characters.
- **Email:** Must conform to a standard email pattern (e.g., `user@example.com`).
- **Password:** Minimum 8 characters, must include:
  - At least one uppercase letter (`A-Z`)
  - At least one lowercase letter (`a-z`)
  - At least one number (`0-9`)
  - At least one special character (`@$!%*?&`)

## ⚠️ Important Note

This is a **front-end only demonstration project**. User data (passwords included) is stored in plain text in the browser's LocalStorage.

**Do not use real passwords with this project.**

## 📝 License

This project is open source and available under the [MIT License](LICENSE).
