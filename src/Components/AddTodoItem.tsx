import React, { useState } from "react";
import { useTodoContext } from "../Context/TodoAppContext";

const AddTodoItem = () => {
  const { todos, setTodos } = useTodoContext();
  const [inputVal, setInputVal] = useState("");

  const handleAddTodo = () => {
    setTodos([...todos, { id: todos?.length + 1, title: inputVal }]);
    setInputVal("");
  };
  return (
    <div className="flex flex-row justify-between items-center gap-4 box-content">
      <input
        name="inputVal"
        value={inputVal}
        className="border border-gray-700 p-4 rounded-lg box-content"
        required={true}
        onChange={(event) => {
          setInputVal(event?.target?.value);
        }}
      />
      <button
        className="bg-blue-300 px-6 py-3 box-content text-white rounded-md"
        onClick={handleAddTodo}
      >
        Add
      </button>
    </div>
  );
};

export default AddTodoItem;
