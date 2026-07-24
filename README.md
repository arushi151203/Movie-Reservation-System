# CineVault 🎬 — Movie Reservation System

A full-stack movie ticket booking platform with two roles — **Member** (browse movies, book showtimes, manage bookings) and **Administrator** (manage films, theatres, and showtimes).

## Tech Stack

- **Frontend:** React + Tailwind CSS
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT

## Features

### Member
- Browse "This Week's Films" with search & genre filters
- View movie details & available showtimes
- Select seats on an interactive seat map
- Checkout with order summary + payment (demo, no real charge)
- View & cancel bookings from "My Bookings"

### Admin
- Overview dashboard (films, theatres, bookings, revenue stats)
- Manage Films (add/edit/remove)
- Manage Theatres (add/edit/remove, seat layout by rows × seats/row)
- Manage Showtimes (add/edit/remove, price, occupancy tracking)

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)

### Setup

```bash
# Clone the repo
git clone <repo-url>
cd cinevault

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### Environment Variables

Create a `.env` file in `/server`:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

### Running Locally

```bash
# Start backend (from /server)
npm run dev

# Start frontend (from /client)
npm run dev
```

## Project Structure

```
cinevault/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── ...
├── server/          # Express backend
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── ...
└── README.md
```

## Git Workflow

1. Pull latest `main` before starting: `git pull origin main`
2. Create your own branch: `git checkout -b feature/your-task-name`
3. Push to your branch: `git push origin feature/your-task-name`
4. Message the team before starting big changes or merging
5. Open a PR — do not push directly to `main`
6. After merge, everyone pulls `main` again before continuing

## Team

| Feature | Owner |
|---|---|
| Authentication | Rakesh Jonnalagadda |
| Movies Browse | Lambadi Saikiran |
| Movie Detail + Admin Movies | Ashmita |
| Seat Selection | Sadanand Madhav Shinde |
| Checkout & Payment | Sanika Gaikwad |
| My Bookings | Choppadhandi Poojitha |
| Admin: Theatres + Showtimes | Aravind Kumar GS |
| Admin Overview | Shyam Gadekar |

## Note

⚠️ Payment is a demo flow — no real transactions are processed.
>>>>>>> 4e4fa764c50a0bd4d1d92149693fb3d7eeec0952
