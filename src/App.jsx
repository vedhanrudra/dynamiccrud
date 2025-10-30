import React from "react";
import "./App.css";
import Table from "./Table";
import Create from "./create";  
import Viewuser from "./viewuser";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Table />} />
      <Route path="/create" element={<Create />} />
      <Route path="/edit/:id" element={<Create />} />
      <Route path="/viewuser/:id" element={<Viewuser />} />
    </Routes>
  );
}

export default App;
