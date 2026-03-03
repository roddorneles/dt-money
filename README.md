# DT Money

This repository contains a React application built during the **HTTP e Performance** module of the Rocketseat ReactJS course. The project is called **DT Money** and serves as a learning exercise to practice:

- React hooks and context API
- Typescript with React
- Component styling with `styled-components`
- Handling HTTP requests with Axios
- Performance improvements and state management

The app simulates a simple financial dashboard where users can add transactions (income or expense) and see a summary of their balance.

## Features

- List transactions fetched from a mock server
- Add new transaction via modal form
- Search and filter transactions
- Display a summary of deposits, withdrawals and total balance

## Getting Started

### Prerequisites

- Node.js (>= 14.x)
- npm (>= 6.x)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Change into the project directory:
   ```bash
   cd dt-money
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Project

The project consists of two parts: a development server (mock API) and the React frontend.

1. Start the mock API server:
   ```bash
   npm run dev:server
   ```
   This command runs `json-server` using the `server.json` file and will make the API available at `http://localhost:3000`.

2. In a separate terminal, start the React development server:
   ```bash
   npm run dev
   ```
   This will start Vite and open the application at `http://localhost:5173` (or another available port).

3. Open the browser and navigate to `http://localhost:5173` to use the app.

## Scripts

- `npm run dev:server` – Launches the JSON server mock API
- `npm run dev` – Starts the React development server via Vite
- `npm run build` – Builds the production bundle
- `npm run preview` – Serves the production build locally

## Project Structure

```
src/
  ├─ components/           # reusable UI components
  ├─ contexts/             # React context and provider for transactions
  ├─ hooks/                # custom hooks (e.g. useSummary)
  ├─ pages/                # page components (Transactions)
  ├─ utils/                # helper functions (formatter)
  ├─ styles/               # global and theme styles
  └─ lib/                  # axios instance
```

## Learning Goals

This project is intended as a playground to:

- Understand how to communicate with HTTP APIs in React
- Practice Typescript typing with components and context
- Organize state using context and custom hooks
- Improve performance by memoization and proper rendering techniques

---

*Created as part of Rocketseat's ReactJS training.*
