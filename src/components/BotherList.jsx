import React, { useState, useEffect } from 'react';
import { Trash2, Plus, CheckCircle, Circle, Edit3, Save, X, Zap } from 'lucide-react';

const BotherList = () => {
  const [bothers, setBothers] = useState(() =>
    JSON.parse(localStorage.getItem('bothers')) || []
  );
  const [botherInput, setBotherInput] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  // Persist bothers to localStorage
  useEffect(() => {
    localStorage.setItem('bothers', JSON.stringify(bothers));
  }, [bothers]);

  const addBother = () => {
    if (!botherInput.trim()) return;

    const newBother = {
      id: Date.now(),
      text: botherInput,
      completed: false,
      priority: 'normal', // normal, high
      createdAt: new Date().toISOString()
    };

    setBothers(prev => [...prev, newBother]);
    setBotherInput('');
  };

  const deleteBother = (id) => {
    setBothers(prev => prev.filter(bother => bother.id !== id));
  };

  const toggleComplete = (id) => {
    setBothers(prev => prev.map(bother =>
      bother.id === id ? { ...bother, completed: !bother.completed } : bother
    ));
  };

  const togglePriority = (id) => {
    setBothers(prev => prev.map(bother =>
      bother.id === id
        ? { ...bother, priority: bother.priority === 'high' ? 'normal' : 'high' }
        : bother
    ));
  };

  const startEditing = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const saveEdit = () => {
    if (!editingText.trim()) return;

    setBothers(prev => prev.map(bother =>
      bother.id === editingId ? { ...bother, text: editingText } : bother
    ));

    setEditingId(null);
    setEditingText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  const completedCount = bothers.filter(bother => bother.completed).length;
  const totalCount = bothers.length;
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h3>Bother List</h3>
        <div style={{ fontSize: '8px', opacity: 0.7 }}>
          {highPriorityCount > 0 && (
            <span style={{ color: 'var(--accent-color)', marginRight: '10px' }}>
              🔥 {highPriorityCount} urgent
            </span>
          )}
          <span style={{ color: 'var(--primary-color)' }}>{completedCount}/{totalCount} done</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '5px', marginBottom: '15px' }}>
        <input
          type="text"
          placeholder="What's bothering you?"
          value={botherInput}
          onChange={(e) => setBotherInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addBother()}
          style={{ flex: 1 }}
        />
        <button className="pixel-button" onClick={addBother}>
          <Plus size={16} />
        </button>
      </div>

      <div className="list-container">
        {bothers.length === 0 ? (
          <div style={{ textAlign: 'center', opacity: 0.5, padding: '20px', fontSize: '10px' }}>
            Nothing bothering you yet? 😌<br />
            <small style={{ fontSize: '8px' }}>Add things that distract you!</small>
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
                    className={bother.completed ? 'completed' : ''}
                    onClick={() => toggleComplete(bother.id)}
                    style={{
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      flex: 1,
                      color: bother.priority === 'high' && !bother.completed ? 'var(--accent-color)' : 'inherit'
                    }}
                  >
                    {bother.completed ? <CheckCircle size={14} color="var(--secondary-color)" /> : <Circle size={14} color="var(--primary-color)" />}
                    {bother.priority === 'high' && !bother.completed && '🔥 '}
                    {bother.text}
                  </span>

                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginLeft: '10px' }}>
                    <Zap
                      size={14}
                      onClick={() => togglePriority(bother.id)}
                      style={{
                        cursor: 'pointer',
                        color: bother.priority === 'high' ? 'var(--accent-color)' : 'var(--text-color)',
                        opacity: bother.priority === 'high' ? 1 : 0.4
                      }}
                      title="Toggle priority"
                    />
                    <Edit3
                      size={14}
                      onClick={() => startEditing(bother.id, bother.text)}
                      style={{ cursor: 'pointer' }}
                    />
                    <Trash2
                      size={14}
                      onClick={() => deleteBother(bother.id)}
                      style={{ cursor: 'pointer' }}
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
        <div style={{ marginTop: '15px' }}>
          <div className="progress-bar-container">
            <div style={{
              width: `${(completedCount / totalCount) * 100}%`,
              height: '100%',
              background: 'var(--accent-color)',
              transition: 'width 0.3s ease'
            }} />
          </div>
          <div style={{ fontSize: '8px', marginTop: '3px', textAlign: 'center', opacity: 0.7 }}>
            Bother Progress
          </div>
        </div>
      )}

      {/* Quick tip */}
      {bothers.length > 0 && completedCount === totalCount && (
        <div style={{
          marginTop: '10px',
          textAlign: 'center',
          fontSize: '8px',
          color: 'var(--secondary-color)',
          fontStyle: 'italic'
        }}>
          🎉 All bothers handled! Time to focus!
        </div>
      )}
    </div>
  );
};

export default BotherList;
