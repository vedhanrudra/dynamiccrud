import React from "react";
import Table from "../component/Table";
import Create from "../component/create";  
import Viewuser from "../component/viewuser";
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
