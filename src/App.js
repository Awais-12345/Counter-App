import React from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { increment, decrement, reset } from './components/create-slice';

function App() {
  const count = useSelector((state) => state.counter.value);
  const patch = useDispatch();
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter: {count}</h1>
      <button onClick={() => patch(increment())}> + </button>
      <button onClick={() => patch(decrement())}> - </button>
      <button onClick={() => patch(reset())}> Reset </button>
    </div>
  );
}

export default App;
