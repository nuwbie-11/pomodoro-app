import React from 'react';
import Timer from './components/Timer';
import TodoList from './components/TodoList';
import BotherList from './components/BotherList';
import './App.css';

const App = () => {
  return (
    <div className="app-container">
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1>RETRO POMO</h1>
        <p style={{ fontSize: '8px', opacity: 0.7, marginTop: '10px' }}>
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

      <footer style={{ 
        textAlign: 'center', 
        marginTop: '40px', 
        fontSize: '8px', 
        opacity: 0.5 
      }}>
        <p>Built with React ⚛️ • Retro vibes only 🎮</p>
      </footer>
    </div>
  );
};

export default App;
