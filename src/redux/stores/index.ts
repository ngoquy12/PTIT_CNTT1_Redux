import { createStore } from "redux";
import reducers from "../reducers";

// Khởi tạo store
const store = createStore(reducers);

export default store;
