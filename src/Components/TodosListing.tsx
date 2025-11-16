import React, { useState } from "react";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useTodoContext } from "../Context/TodoAppContext";
import Box from "@mui/material/Box";

import Modal from "@mui/material/Modal";

interface TodoItem {
  id: number | null;
  title: string;
}

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

const TodosListing: React.FC = () => {
  const { todos, setTodos } = useTodoContext();
  const [open, setOpen] = useState<boolean>(false);
  const [editItem, setEditItem] = useState<TodoItem>({ id: null, title: "" });

  const handleDeleteTodo = (id: number | null) => {
    let todosAfterRemove = todos.filter((item) => item?.id !== id);
    setTodos([...todosAfterRemove]);
  };


  const handleClose = () => {
    setOpen(false);
  };


  

  const handleEditItem = (item: TodoItem) => {
    setOpen(true);
    setEditItem((prevData) => ({
      ...prevData,
      ...item,
    }));
  };

  const handleUpdateTodo = () => {
    let updatedItems = todos?.map((filteredItem) =>
      filteredItem?.id === editItem?.id
        ? { ...filteredItem, ...editItem }
        : filteredItem
    );
    setEditItem({ id: null, title: "" });
    setTodos([...updatedItems]);
    setOpen(false);
  };
  return (
    <div className="flx flex-col gap-4">
      {todos?.map((todo) => {
        return (
          <div
            className="flex flex-row items-center gap-6 border-2 rounded-lg p-4 w-full mb-6"
            key={todo?.id}
          >
            <h3 className="font-serif font-semibold w-full">{todo?.title}</h3>
            <EditIcon
              className="cursor-pointer"
              onClick={() => {
                handleEditItem(todo);
              }}
            />
            <DeleteIcon
              className="cursor-pointer"
              onClick={() => {
                handleDeleteTodo(todo?.id);
              }}
            />
          </div>
        );
      })}

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div className="flex flex-row justify-between items-center gap-4 box-content">
            <input
              name="inputVal"
              value={editItem?.title}
              className="border border-gray-700 p-4 rounded-lg box-content"
              required={true}
              onChange={(event) => {
                setEditItem((prevData) => ({
                  ...prevData,
                  title: event?.target?.value,
                }));
              }}
            />
            <button
              className="bg-blue-300 px-6 py-3 box-content text-white rounded-md"
              onClick={handleUpdateTodo}
            >
              Edit
            </button>
          </div>
        </Box>
      </Modal>
    </div>
  );
};

export default TodosListing;
// const todoItems = [
//   {
//     id: 1,
//     title: "Todo Item 1",
//   },
//   {
//     id: 2,
//     title: "Todo Item 2",
//   },
//   {
//     id: 3,
//     title: "Todo Item 3",
//   },
//   {
//     id: 4,
//     title: "Todo Item 4",
//   },
//   {
//     id: 5,
//     title: "Todo Item 5",
//   },
// ];
