import "./App.css";
import AddTodoItem from "./Components/AddTodoItem";
import TodosListing from "./Components/TodosListing";

function App() {
  return (
    <div className="h-[100vh] flex flex-col items-center justify-center">
      <h1 className="font-bold text-[40px] text-blue-500">
        Todo List Using Context API-3
      </h1>
      <TodosListing />
      <AddTodoItem />
    </div>
  );
}

export default App;
