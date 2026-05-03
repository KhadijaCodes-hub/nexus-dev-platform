# NexusDev Platform

![NexusDev](https://img.shields.io/badge/Status-Active-brightgreen) ![License](https://img.shields.io/badge/License-MIT-blue)

A modern, full-stack web platform for NexusDev — a digital agency that builds AI-powered applications, beautiful websites, and robust software solutions. 

## 🚀 Features

- **Dynamic Frontend**: Modern and responsive UI built with HTML, CSS (Vanilla), and JavaScript. Features a dark-themed, glassmorphic design system.
- **Service Management**: Explore and request digital services such as web development, AI integration, and more.
- **Robust Backend**: Python/Flask backend providing reliable APIs and data management.
- **Secure Authentication**: Built-in JWT and 2FA authentication for secure user sessions.
- **Modern Aesthetics**: Smooth animations, gradient typography, and a premium user experience.

## 🛠️ Tech Stack

- **Frontend**: HTML5, Vanilla CSS, Vanilla JavaScript
- **Backend**: Python, Flask
- **Database**: PostgreSQL (Migrated from MongoDB)
- **Other Integrations**: Stripe (Payments), Socket.IO (WebRTC/Meetings)

## 📂 Project Structure

```
nexus-dev/
├── backend/          # Flask application, API endpoints, and database models
├── frontend/         # HTML pages, CSS styles, and JS scripts
│   ├── css/          # Stylesheets (e.g., style.css, services.css)
│   ├── js/           # Client-side scripts
│   └── pages/        # HTML views (e.g., services.html, service-detail.html)
├── index.html        # Main landing page
└── README.md         # Project documentation
```

## ⚙️ Local Development Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/nexus-dev.git
   cd nexus-dev
   ```

2. **Backend Setup:**
   - Navigate to the `backend` directory.
   - Create a virtual environment and activate it:
     ```bash
     python -m venv .venv
     # On Windows
     .venv\Scripts\activate
     # On Mac/Linux
     source .venv/bin/activate
     ```
   - Install the dependencies:
     ```bash
     pip install -r requirements.txt
     ```
   - Configure your `.env` file with database credentials and API keys.
   - Run the Flask server:
     ```bash
     flask run
     ```

3. **Frontend Setup:**
   - You can simply serve the root directory using any local web server. For example:
     ```bash
     npx serve .
     ```
   - Open `http://localhost:3000` in your browser.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/your-username/nexus-dev/issues).

## 📄 License

This project is licensed under the MIT License.
