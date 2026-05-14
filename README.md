# Context Refactor App

## Author
- Eric Cashman
- AD312

## Description
This project demonstrates the refactoring of **Prop Drilling** to the **React Context API**. 
In many growing React applications, data gets passed through multiple layers of components 
that don't actually need it — just to reach a deeply nested component that does. This is 
known as "prop drilling" and can make code hard to read, maintain, and debug.

This app solves that problem by using React's built-in `createContext()` and `useContext()` 
hooks to share user data globally across the component tree without passing props manually.

---

## The Problem (Before Refactoring)
The component tree looked like this:

App ➔ Dashboard ➔ Sidebar ➔ UserProfile

The `user` object was passed as a prop through **Dashboard** and **Sidebar** even though 
neither of those components actually used the data. They only existed as "middlemen" 
passing it further down the tree.

```jsx
// ❌ Before — Prop Drilling
<Dashboard user={user} />         // Dashboard doesn't use user
  <Sidebar user={user} />         // Sidebar doesn't use user
    <UserProfile user={user} />   // Only UserProfile needs it
```

---

## The Solution (After Refactoring)
Using the React Context API, the `user` object is now stored in a central `UserProvider` 
and accessed directly by any component that needs it — no middlemen required.

```jsx
// ✅ After — Context API
<UserProvider>
  <Dashboard />       // No props needed
    <Sidebar />       // No props needed
      <UserProfile /> // Accesses user directly via useContext()
</UserProvider>
```

---

## Features
- Centralized user state managed via `UserContext`
- `UserProvider` wraps the app and supplies data to all children
- `useContext()` used to consume data in deeply nested components
- Theme toggle button that updates global state from a nested component
- Clean, readable component tree with no unnecessary prop passing

---

## Tech Stack
- [React](https://react.dev/) (v18+)
- [Vite](https://vitejs.dev/) (Build tool with HMR)
- JavaScript (JSX)
- CSS

---

## Project Structure
context-refactor-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Displays app title and welcome message (uses context)
│   │   ├── Dashboard.jsx     # Middle layer — passes NO props
│   │   ├── Sidebar.jsx       # Middle layer — passes NO props
│   │   └── UserProfile.jsx   # Deeply nested — consumes context directly
│   ├── UserContext.jsx       # createContext(), UserProvider, user state
│   ├── App.jsx               # Wraps app in UserProvider
│   ├── App.css               # Application styles
│   └── main.jsx              # React DOM entry point
├── index.html
├── package.json
└── README.md

---

## How to Run

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- npm (comes with Node.js)

### Installation & Setup

1. **Clone the repository:**
```bash
git clone https://github.com/YOUR-USERNAME/context-refactor-app.git
```

2. **Navigate into the project directory:**
```bash
cd context-refactor-app
```

3. **Install dependencies:**
```bash
npm install
```

4. **Start the development server:**
```bash
npm run dev
```

5. **Open your browser and visit:**

http://localhost:5173


---

## Component Breakdown

### `UserContext.jsx`
- Initializes the context using `createContext()`
- `UserProvider` holds the `user` state object containing:
  - `name`
  - `email`
  - `themePreference`
- Exports both `UserContext` and `UserProvider`

### `App.jsx`
- Wraps the entire app inside `<UserProvider>`
- Renders `<Navbar />` and `<Dashboard />`
- Does **not** pass any user props

### `Navbar.jsx`
- Consumes `UserContext` via `useContext()`
- Displays the app title and a personalized welcome message

### `Dashboard.jsx`
- Middle-layer component
- Renders `<Sidebar />`
- Does **not** receive or pass any props related to user data

### `Sidebar.jsx`
- Middle-layer component
- Renders `<UserProfile />`
- Does **not** receive or pass any props related to user data

### `UserProfile.jsx`
- Deeply nested component
- Consumes `UserContext` directly via `useContext()`
- Displays user's name, email, and theme preference
- Contains a **Toggle Theme** button that updates global context state

---

## Test Cases

### Normal Cases

| # | Test Case | Steps | Expected Result |
|---|-----------|-------|-----------------|
| 1 | Display user info | Load the app and view the UserProfile section | User's name and email render correctly |
| 2 | Navbar greeting | Load the app and view the Navbar | Navbar displays "Welcome, [user name]!" |
| 3 | Theme toggle | Click the "Toggle Theme" button | Theme switches between "light" and "dark" |

### Edge Cases

| # | Test Case | Steps | Expected Result |
|---|-----------|-------|-----------------|
| 4 | Empty email field | Set `email: ""` in UserContext useState | App renders without crashing; email field shows blank |
| 5 | Long username | Set name to a very long string in UserContext | UI handles overflow gracefully without breaking layout |
| 6 | Rapid toggling | Click the "Toggle Theme" button rapidly multiple times | State remains consistent; no crashes or unexpected behavior |

---

## Key Concepts Demonstrated

| Concept | Location |
|---------|----------|
| `createContext()` | `UserContext.jsx` |
| `useState` inside Provider | `UserContext.jsx` |
| `useContext()` hook | `Navbar.jsx`, `UserProfile.jsx` |
| Eliminating prop drilling | `Dashboard.jsx`, `Sidebar.jsx` |
| Updating global state from nested component | `UserProfile.jsx` toggle button |

---
