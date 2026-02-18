import React from 'react';

interface TodoFooterProps {
  count: number;
}

const TodoFooter: React.FC<TodoFooterProps> = ({ count }) => (
  <footer style={{ marginTop: 24, color: '#888' }}>
    <small>{count} items</small>
  </footer>
);

export default TodoFooter;
