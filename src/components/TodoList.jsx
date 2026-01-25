import React, { useState, useEffect } from 'react';
import { Trash2, Plus, CheckCircle, Circle, Edit3, Save, X } from 'lucide-react';

const TodoList = () => {
  const [todos, setTodos] = useState(() =>
    JSON.parse(localStorage.getItem('todos')) || []
  );
  const [todoInput, setTodoInput] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  // Persist todos to localStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!todoInput.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: todoInput,
      completed: false,
      createdAt: new Date().toISOString()
    };

    setTodos(prev => [...prev, newTodo]);
    setTodoInput('');
  };

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const startEditing = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const saveEdit = () => {
    if (!editingText.trim()) return;

    setTodos(prev => prev.map(todo =>
      todo.id === editingId ? { ...todo, text: editingText } : todo
    ));

    setEditingId(null);
    setEditingText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="pixel-border">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h3>Todo Tasks</h3>
        <div style={{ fontSize: '8px', opacity: 0.7, color: 'var(--primary-color)' }}>
          {completedCount}/{totalCount} completed
        </div>
      </div>

      <div style={{ display: 'flex', gap: '5px', marginBottom: '15px' }}>
        <input
          type="text"
          placeholder="Add new task..."
          value={todoInput}
          onChange={(e) => setTodoInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          style={{ flex: 1 }}
        />
        <button className="pixel-button" onClick={addTodo}>
          <Plus size={16} />
        </button>
      </div>

      <div className="list-container">
        {todos.length === 0 ? (
          <div style={{ textAlign: 'center', opacity: 0.5, padding: '20px', fontSize: '10px' }}>
            No tasks yet. Add one above!
          </div>
        ) : (
          todos.map(todo => (
            <div key={todo.id} className="list-item">
              {editingId === todo.id ? (
                // Editing mode
                <div style={{ display: 'flex', gap: '5px', flex: 1 }}>
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') saveEdit();
                      if (e.key === 'Escape') cancelEdit();
                    }}
                    style={{ flex: 1, fontSize: '10px' }}
                    autoFocus
                  />
                  <button
                    className="pixel-button"
                    onClick={saveEdit}
                    style={{ padding: '5px' }}
                  >
                    <Save size={12} />
                  </button>
                  <button
                    className="pixel-button"
                    onClick={cancelEdit}
                    style={{ padding: '5px' }}
                  >
                    <X size={12} />
                  </button>
                </div>
              ) : (
                // Normal mode
                <>
                  <span
                    className={todo.completed ? 'completed' : ''}
                    onClick={() => toggleComplete(todo.id)}
                    style={{
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      flex: 1
                    }}
                  >
                    {todo.completed ? <CheckCircle size={14} color="var(--secondary-color)" /> : <Circle size={14} color="var(--primary-color)" />}
                    {todo.text}
                  </span>

                  <div style={{ display: 'flex', gap: '8px', marginLeft: '10px' }}>
                    <Edit3
                      size={14}
                      onClick={() => startEditing(todo.id, todo.text)}
                      style={{ cursor: 'pointer' }}
                      className="icon-hover"
                    />
                    <Trash2
                      size={14}
                      onClick={() => deleteTodo(todo.id)}
                      style={{ cursor: 'pointer' }}
                      className="icon-hover"
                    />
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>

      {/* Progress bar for completed tasks */}
      {totalCount > 0 && (
        <div style={{ marginTop: '15px' }}>
          <div className="progress-bar-container">
            <div style={{
              width: `${(completedCount / totalCount) * 100}%`,
              height: '100%',
              background: 'var(--secondary-color)',
              transition: 'width 0.3s ease'
            }} />
          </div>
          <div style={{ fontSize: '8px', marginTop: '3px', textAlign: 'center', opacity: 0.7 }}>
            Task Progress
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoList;
