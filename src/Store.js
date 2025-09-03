import { createStore, applyMiddleware } from "redux";
import thunk from "redux-thunk";

const initialState = {
  loading: false,
  data: [],
  error: null,
};

function Reducer(state = initialState, action) {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return { ...state, loading: false, data: action.payload };
    case "FETCH_FAILED":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

const Store = createStore(Reducer, applyMiddleware(thunk));

export default Store;
