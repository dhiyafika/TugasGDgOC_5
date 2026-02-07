import React from 'react'
import { FaTrash, FaCheck } from 'react-icons/fa';
import Button from '../Button';

export default function TodoItem({ sortedTodo, deleteTodo, toggleComplete }) {
  return (
    <ul id="todo-list" className="todo-list">
      {sortedTodo.map((element) => {
        return (
          <li key={element.id}>
            <span
              style={{
                textDecoration: element.completed ? "line-through" : "none",
              }}
            >
              <b>{element.id}</b> {element.deskripsi}
            </span>

            <button onClick={() => toggleComplete(element.id)}>
              <FaCheck />
            </button>

            <Button
              variant="danger"
              onClick={() => deleteTodo(element.id)}
            >
              <FaTrash />
            </Button>
            
          </li>
        );
      })}
    </ul>
  );
}
