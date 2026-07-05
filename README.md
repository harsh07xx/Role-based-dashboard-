# Role-Based Dashboard

A role-based login dashboard (Admin & User views) built with vanilla HTML, CSS, and JavaScript — no frameworks, no build step.

## Folder Structure

```
.
├── index.html
├── css/
│   ├── base.css          # reset, CSS variables, global typography, animations
│   ├── login.css         # login screen styles
│   ├── layout.css        # app shell, top bar, nav tabs, search bar
│   └── components.css    # stat cards, tables, order cards, settings form, chart
├── js/
│   ├── data.js           # mock data: accounts, products, users, orders
│   ├── auth.js           # login / logout / session handling
│   ├── navigation.js     # tab switching logic
│   ├── admin.js          # admin panel: tables, live search, analytics chart
│   ├── user.js           # user panel: order history, settings form
│   └── main.js           # entry point — wires everything together on load
└── README.md
```

## Features

- **Role-based views** — Admin and User see completely different dashboards after login.
- **Live search** — filter the Products and Users tables as you type.
- **Analytics chart** — simple CSS bar chart showing a 6-month traffic trend.
- **Order history with status badges** — Delivered / Pending / Cancelled.
- **Settings tab** (User role) — edit profile fields and toggle notification preferences (session only, no backend).

## Demo Credentials

**Admin**
- Email: `admin1213@gmail.com`
- Password: `admin@1213`

**User**
- Email: `user1213@gmail.com`
- Password: `User@1213`

## Run Locally

Just open `index.html` in your browser — no build step, no server required.

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: role-based dashboard"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```
