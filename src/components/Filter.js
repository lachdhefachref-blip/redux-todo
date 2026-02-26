import React from "react";
import { useDispatch } from "react-redux";
import { setFilter } from "../redux/actions";

const Filter = () => {
  const dispatch = useDispatch();

  return (
    <div style={{ margin: "10px 0" }}>
      <button onClick={() => dispatch(setFilter("ALL"))}>Toutes</button>
      <button onClick={() => dispatch(setFilter("DONE"))}>Fait</button>
      <button onClick={() => dispatch(setFilter("NOT_DONE"))}>Pas fait</button>
    </div>
  );
};

export default Filter;