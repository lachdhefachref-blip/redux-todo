import { createStore } from "redux";
import reducer from "./reducer";

// Crée le store Redux
const store = createStore(reducer);

export default store;