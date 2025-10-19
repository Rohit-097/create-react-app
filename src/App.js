import React from "react";
import "./styles.css";
import Header from './Components/header';
import Button from './Components/Button';
import TodoItems from './Components/TodoItems';


function App () {
  return (
    <div className="top-container">
      <div className="tododiv">
        <Header/>
        <TodoItems />
        <TodoItems />
        <TodoItems />
        <TodoItems />
        <Button />
      </div>
    </div>
  );
}

export default App;
