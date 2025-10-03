import { useState } from "react";

type Todo = {
  title: string;
  id: number;
  isCompleted: boolean;
};

const useTodo = () => {
  const [todos, setTodo] = useState<Todo[]>([]);

  const addTodo = (data: string) => {
    const newTodo: Todo = {
      title: data,
      id: Math.floor(Math.random() * 1000),
      isCompleted: false,
    };
    setTodo((prevState) => [...prevState, newTodo]);
  };

  const deleteTodo = (id: number) => {
    setTodo((prevState) => prevState.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id: number) => {
    setTodo((prevState) =>
      prevState.map((todos) =>
        todos.id === id ? { ...todos, isComleted: !todos.isCompleted } : todos
      )
    );
  };

  return {
    todos,
    addTodo,
    deleteTodo,
    toggleTodo
  };
};

export default useTodo;
