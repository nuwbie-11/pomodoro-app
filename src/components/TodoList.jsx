import React, { useState } from 'react';
import { Trash2, Plus, CheckCircle, Circle, Edit3, Save, X } from 'lucide-react';
import useList from '../hooks/useList';

const TodoList = () => {
  const {
    items: todos,
    editingId,
    editingText,
    setEditingText,
    addItem,
    deleteItem,
    toggleComplete,
    startEditing,
    saveEdit,
    cancelEdit,
    getStats
  } = useList('todos');

  const [todoInput, setTodoInput] = useState('');

  const handleAddTodo = () => {
    if (addItem(todoInput)) {
      setTodoInput('');
    }
  };

  const { total: totalCount, completed: completedCount } = getStats();

  return (
    <div className="pixel-border">
      <div className="list-header">
        <h3>Todo Tasks</h3>
        <div className="list-stats">
          {completedCount}/{totalCount} completed
        </div>
      </div>

      <div className="input-group">
        <input
          type="text"
          placeholder="Add new task..."
          value={todoInput}
          onChange={(e) => setTodoInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddTodo()}
          className="flex-1"
        />
        <button className="pixel-button" onClick={handleAddTodo}>
          <Plus size={16} />
        </button>
      </div>

      <div className="list-container">
        {todos.length === 0 ? (
          <div className="empty-state">
            No tasks yet. Add one above!
          </div>
        ) : (
          todos.map(todo => (
            <div key={todo.id} className="list-item">
              {editingId === todo.id ? (
                // Editing mode
                <div className="edit-mode-container">
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEdit();
                      if (e.key === 'Escape') cancelEdit();
                    }}
                    className="flex-1 font-10"
                    autoFocus
                  />
                  <button
                    className="pixel-button small-button"
                    onClick={saveEdit}
                  >
                    <Save size={12} />
                  </button>
                  <button
                    className="pixel-button small-button"
                    onClick={cancelEdit}
                  >
                    <X size={12} />
                  </button>
                </div>
              ) : (
                // Normal mode
                <>
                  <span
                    className={`pointer list-item-text ${todo.completed ? 'completed' : ''}`}
                    onClick={() => toggleComplete(todo.id)}
                  >
                    {todo.completed ? <CheckCircle size={14} color="var(--secondary-color)" /> : <Circle size={14} color="var(--primary-color)" />}
                    {todo.text}
                  </span>

                  <div className="list-actions">
                    <Edit3
                      size={14}
                      onClick={() => startEditing(todo.id, todo.text)}
                      className="pointer icon-hover"
                    />
                    <Trash2
                      size={14}
                      onClick={() => deleteItem(todo.id)}
                      className="pointer icon-hover"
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
        <div className="mt-15">
          <div className="progress-bar-container">
            <div style={{
              width: `${(completedCount / totalCount) * 100}%`,
              height: '100%',
              background: 'var(--secondary-color)',
              transition: 'width 0.3s ease'
            }} />
          </div>
          <div className="progress-label">
            Task Progress
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoList;
