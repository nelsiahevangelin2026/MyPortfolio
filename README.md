# Dynamic Personal Portfolio & Admin Dashboard

A full-stack personal portfolio web application built with **Node.js**, **Express**, and **Vanilla HTML/CSS/JavaScript**, allowing the owner to dynamically manage profile details, skills, projects, and achievements through a graphical admin interface without modifying source code.

## Live Links

- **Public Portfolio:** `https://nelsiahsportfolio.onrender.com/`
- **Admin Dashboard:** `https://onrender.com/admin.html`

## Architecture Overview

- **Frontend (`public/`):** Responsive HTML5, CSS3 (Custom Properties & Grid), and ES6 JavaScript communicating asynchronously with the backend via `fetch()`.
- **Backend (`server.js`):** Node.js + Express REST API handling CRUD operations, input validation, and static file serving.
- **Data Persistence (`data.json`):** Lightweight JSON file storage read and updated dynamically by the API.

## REST API Endpoints

| Method   | Endpoint            | Description                                                            |
| :------- | :------------------ | :--------------------------------------------------------------------- |
| `GET`    | `/api/portfolio`    | Retrieve full portfolio data (profile, skills, projects, achievements) |
| `PUT`    | `/api/profile`      | Update student profile details and social links                        |
| `POST`   | `/api/:section`     | Add a new item to `skills`, `projects`, or `achievements`              |
| `PUT`    | `/api/:section/:id` | Update an existing item by ID                                          |
| `DELETE` | `/api/:section/:id` | Delete an item by ID                                                   |

## Local Setup Instructions

1. Clone this repository:
   ```bash
   git clone https://github.com/nelsiahevangelin2026/MyPortfolio
   cd marvel-portfolio
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open `http://localhost:3000` for the public portfolio and `http://localhost:3000/admin.html` for the admin dashboard.

## Known Limitations

- **File-Based Storage:** Uses `data.json` instead of a cloud database; on free-tier ephemeral hosting (like Render), edits made after deployment may reset when the server spins down or redeploys.
- **Basic Admin Access:** The admin route does not yet enforce server-side session authentication.
