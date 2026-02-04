# Student Info App

A modern React web application demonstrating component usage, props, state management, client-side routing, and API integration.

## Features

- **Component-based architecture** with reusable HeaderComponent and StudentComponent
- **Props and State management** for dynamic data display
- **Client-side routing** with React Router (Home and Students pages)
- **API integration** with JSONPlaceholder for fetching user data
- **Loading states** and error handling
- **Professional UI design** with modern styling

## Tech Stack

- React 18
- Vite
- React Router DOM
- Fetch API

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── HeaderComponent.jsx
│   └── StudentComponent.jsx
├── pages/
│   ├── Home.jsx
│   └── Students.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Requirements Met

### Part A - Project Setup ✅
- React project created with Vite
- Proper folder structure (components, pages)
- Runs successfully in browser

### Part B - Components & Props ✅
- HeaderComponent and StudentComponent created
- Props used for passing data (name, course, year)
- State management implemented
- Button with event handlers

### Part C - Routing ✅
- Client-side routing with React Router
- Home and Students pages
- Navigation links

### Part D - API Integration ✅
- Fetches data from JSONPlaceholder API
- Displays data in list format
- Loading state implemented
- Error handling included

## License

MIT
