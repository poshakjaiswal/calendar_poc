import React from 'react';
import Calendar from './components/Calendar/Calendar';
import './App.css';

/**
 * Main Application Component
 *
 * Acts as the root component and wraps the main Calendar module.
 * In a production app, this would include routing, authentication,
 * global state management, etc.
 */
function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Audit Calendar</h1>
        <p>Supplier Quality Audit Tracker</p>
      </header>
      <main className="app-main">
        <Calendar />
      </main>
    </div>
  );
}

export default App;
