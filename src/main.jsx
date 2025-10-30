import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import App from "./routes/App.jsx";
import usersReducer from "./store/userReducer";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";


const store = configureStore({
  reducer: {
    users: usersReducer,
  },
});


createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
