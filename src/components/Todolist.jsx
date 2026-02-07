import { useState, useMemo } from 'react';
import '../assets/css/todolist.css';
import Button from './Button';
import TodoItem from './atoms/TodoItem';
import NoItem from "./atoms/NoItem";



const TodoList = ({ inputRef }) => {
  const [isAscending, setIsAscending] = useState(true);
  const [todo, setTodo] = useState('');

  const [list, setList] = useState([
    {
      id: 1,
      deskripsi: 'Belajar ReactJs',
      completed: false,
    },
  ]);

  const addTodoHandler = () => {
    if (!todo.trim()) return;

    const data = {
      id: list.length === 0 ? 1 : list.at(-1).id + 1,
      deskripsi: todo,
      completed: false,
    };

    setList([...list, data]);
    setTodo('');
  };

  const deleteTodo = (id) => {
    const filterTodo = list.filter((item) => item.id !== id);
    setList(filterTodo);
  };

  const toggleComplete = (id) => {
    const updated = list.map((item) =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    );

    setList(updated);
  };

  const sortedTodo = useMemo(() => {
    return [...list].sort((a, b) => {
      return isAscending ? a.id - b.id : b.id - a.id;
    });
  }, [list, isAscending]);

  const completedCount = list.filter(item => item.completed).length;

  return (
    <div className="card todo-section">
      <h3>My Tasks</h3>

      <p>
        Todolist selesai {completedCount} / {list.length}
      </p>

      <div className="input-group">
        <input
          ref={inputRef}
          type="text"
          value={todo}
          placeholder="Tulis tugas baru..."
          onChange={(e) => setTodo(e.target.value)}
        />

        <Button
          type="button"
          variant="warning"
          onClick={() => setIsAscending(!isAscending)}
        >
          Filter
        </Button>

        <Button
          type="button"
          variant="primary"
          onClick={addTodoHandler}
        >
          Add
        </Button>
      </div>

      {list.length === 0 ? (
        <NoItem />
      ) : (
        <TodoItem 
          sortedTodo={sortedTodo} 
          deleteTodo={deleteTodo}
          toggleComplete={toggleComplete}
        />
      )}
    </div>
  );
};

export default TodoList;
