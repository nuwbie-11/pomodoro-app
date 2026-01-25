import React from 'react';
import Timer from './components/Timer';
import TodoList from './components/TodoList';
import BotherList from './components/BotherList';

const App = () => {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>RETRO POMO</h1>
        <p className="app-subtitle">
          Stay focused • Get things done • Handle distractions
        </p>
      </header>

      {/* Timer Section */}
      <Timer />

      <div className="grid">
        {/* Todo List */}
        <TodoList />

        {/* Bother List */}
        <BotherList />
      </div>

      <footer className="app-footer">
        <p>Built with React ⚛️ • Retro vibes only 🎮</p>
      </footer>
    </div>
  );
};

export default App;
