import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { TodoAppContextProvider } from "./Context/TodoAppContext.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <TodoAppContextProvider>
      <App />
    </TodoAppContextProvider>
  </StrictMode>
);
