import { useState } from "react";
import "./App.css";
import useTodo from "./hooks/useTodo";

function App() {
  const { todos, addTodo, deleteTodo, toggleTodo } = useTodo();
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim() === "") return;
    addTodo(input);
    setInput("");
  };

  return (
    <div className=" flex items-center justify-center">
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">📝 Todo List</h1>

        <div className="flex mb-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 border border-gray-300 p-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleAdd}
            className="bg-blue-500 text-white px-4 rounded-r-md hover:bg-blue-600"
          >
            Добавить
          </button>
        </div>

        <ol className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between bg-gray-50 border border-gray-200 p-2 rounded-md"
            >
              <label className="flex items-center gap-2 flex-1">
                <input
                  type="checkbox"
                  checked={todo.isCompleted}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-4 h-4 text-blue-500"
                />
                <span
                  className={`${
                    todo.isCompleted ? "line-through text-gray-500" : ""
                  }`}
                >
                  {todo.title}
                </span>
              </label>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 hover:text-red-700 text-sm font-medium"
              >
                delete
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default App;
