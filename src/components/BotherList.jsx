import React, { useState } from 'react';
import { Trash2, Plus, CheckCircle, Circle, Edit3, Save, X, Zap } from 'lucide-react';
import useList from '../hooks/useList';

const BotherList = () => {
  const {
    items: bothers,
    editingId,
    editingText,
    setEditingText,
    addItem,
    deleteItem,
    toggleComplete,
    updateItem,
    startEditing,
    saveEdit,
    cancelEdit,
    getStats
  } = useList('bothers');

  const [botherInput, setBotherInput] = useState('');

  const handleAddBother = () => {
    if (addItem(botherInput, { priority: 'normal' })) {
      setBotherInput('');
    }
  };

  const togglePriority = (id) => {
    const bother = bothers.find(b => b.id === id);
    if (bother) {
      updateItem(id, { priority: bother.priority === 'high' ? 'normal' : 'high' });
    }
  };

  const { total: totalCount, completed: completedCount } = getStats();
  const highPriorityCount = bothers.filter(bother => bother.priority === 'high' && !bother.completed).length;

  // Sort bothers: high priority first, then by completion status, then by creation date
  const sortedBothers = [...bothers].sort((a, b) => {
    if (a.priority === 'high' && b.priority === 'normal') return -1;
    if (a.priority === 'normal' && b.priority === 'high') return 1;
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return (
    <div className="pixel-border">
      <div className="list-header">
        <h3>Bother List</h3>
        <div className="list-stats">
          {highPriorityCount > 0 && (
            <span style={{ color: 'var(--accent-color)', marginRight: '10px' }}>
              🔥 {highPriorityCount} urgent
            </span>
          )}
          <span>{completedCount}/{totalCount} done</span>
        </div>
      </div>

      <div className="input-group">
        <input
          type="text"
          placeholder="What's bothering you?"
          value={botherInput}
          onChange={(e) => setBotherInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddBother()}
          className="flex-1"
        />
        <button className="pixel-button" onClick={handleAddBother}>
          <Plus size={16} />
        </button>
      </div>

      <div className="list-container">
        {bothers.length === 0 ? (
          <div className="empty-state">
            Nothing bothering you yet? 😌<br />
            <small className="font-8">Add things that distract you!</small>
          </div>
        ) : (
          sortedBothers.map(bother => (
            <div
              key={bother.id}
              className="list-item"
              style={{
                borderLeft: bother.priority === 'high' ? '4px solid var(--accent-color)' : '4px solid transparent',
                paddingLeft: '16px'
              }}
            >
              {editingId === bother.id ? (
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
                    className={`pointer list-item-text ${bother.completed ? 'completed' : ''}`}
                    onClick={() => toggleComplete(bother.id)}
                    style={{
                      color: bother.priority === 'high' && !bother.completed ? 'var(--accent-color)' : 'inherit'
                    }}
                  >
                    {bother.completed ? <CheckCircle size={14} color="var(--secondary-color)" /> : <Circle size={14} color="var(--primary-color)" />}
                    {bother.priority === 'high' && !bother.completed && '🔥 '}
                    {bother.text}
                  </span>

                  <div className="list-actions">
                    <Zap
                      size={14}
                      onClick={() => togglePriority(bother.id)}
                      className="pointer"
                      style={{
                        color: bother.priority === 'high' ? 'var(--accent-color)' : 'var(--text-color)',
                        opacity: bother.priority === 'high' ? 1 : 0.4
                      }}
                      title="Toggle priority"
                    />
                    <Edit3
                      size={14}
                      onClick={() => startEditing(bother.id, bother.text)}
                      className="pointer"
                    />
                    <Trash2
                      size={14}
                      onClick={() => deleteItem(bother.id)}
                      className="pointer"
                    />
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>

      {/* Progress bar for completed bothers */}
      {totalCount > 0 && (
        <div className="mt-15">
          <div className="progress-bar-container">
            <div style={{
              width: `${(completedCount / totalCount) * 100}%`,
              height: '100%',
              background: 'var(--accent-color)',
              transition: 'width 0.3s ease'
            }} />
          </div>
          <div className="progress-label">
            Bother Progress
          </div>
        </div>
      )}

      {/* Quick tip */}
      {bothers.length > 0 && completedCount === totalCount && (
        <div className="success-message">
          🎉 All bothers handled! Time to focus!
        </div>
      )}
    </div>
  );
};

export default BotherList;
