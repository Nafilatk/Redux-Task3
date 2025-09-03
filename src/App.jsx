import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchdata } from "./Action";

function App() {
  const { loading, data, error } = useSelector((state) => state);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchdata());
  }, [dispatch]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Redux Thunk Example</h1>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {data.slice(0, 5).map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
