import { combineReducers } from "redux";
import counterReducer from "./counter.reducer";
import randomReducer from "./random.reducer";
import profileReducer from "./profile.reducer";

// Gộp tất cả các reducer của toàn bộ dự án
const reducers = combineReducers({
  counter: counterReducer,
  random: randomReducer,
  profile: profileReducer,
});

// Store lúc này sẽ trả về dữ liệu sau khi dùng hook useSelector
// {
//   counter: 0,
//   random: [],
//   profile: {...},
// }

export default reducers;
