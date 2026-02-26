import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/actions";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  const handleEdit = () => {
    dispatch(editTask(task.id, newDesc));
    setEditMode(false);
  };

  return (
    <div style={{ margin: "8px 0" }}>
      {editMode ? (
        <>
          <input
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
          />
          <button onClick={handleEdit}>Enregistrer</button>
        </>
      ) : (
        <>
          <span
            onClick={() => dispatch(toggleTask(task.id))}
            style={{
              textDecoration: task.isDone ? "line-through" : "none",
              cursor: "pointer",
              marginRight: "10px",
            }}
          >
            {task.description}
          </span>
          <button onClick={() => setEditMode(true)}>Modifier</button>
        </>
      )}
    </div>
  );
};

export default Task;