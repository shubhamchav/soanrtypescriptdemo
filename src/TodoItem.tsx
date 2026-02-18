import React from 'react';

interface TodoItemProps {
  text: string;
  completed: boolean;
  onToggle: () => void;
  onRemove: () => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ text, completed, onToggle, onRemove }) => (
  <li style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
    <span
      onClick={onToggle}
      style={{
        textDecoration: completed ? 'line-through' : 'none',
        flex: 1,
        cursor: 'pointer',
        color: completed ? '#888' : '#222'
      }}
    >
      {text}
    </span>
    <button onClick={onRemove} style={{ marginLeft: 8 }}>Remove</button>
  </li>
);

export default TodoItem;
