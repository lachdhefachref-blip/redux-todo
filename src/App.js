import React from "react";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import Filter from "./components/Filter";

function App() {
  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h1>Redux ToDo App</h1>
      <AddTask />
      <Filter />
      <ListTask />
    </div>
  );
}

export default App;