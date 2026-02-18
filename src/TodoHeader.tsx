import React from 'react';

interface TodoHeaderProps {
  title: string;
}

const TodoHeader: React.FC<TodoHeaderProps> = ({ title }) => (
  <header style={{ marginBottom: 24 }}>
    <h2>{title}</h2>
  </header>
);

export default TodoHeader;
