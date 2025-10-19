import React from "react";
import "../styles.css";

const TodoItems = () => {
    return (
        <li className="li">
            <span>
            <input type="checkbox" />
            <span>Eat</span>
            </span>
            <p>...</p>
        </li>
    )
}

export default TodoItems;