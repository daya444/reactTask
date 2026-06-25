import { useRef, useState } from "react";

 export function Counter() {
  const renderCount = useRef(0);
  const [count, setCount] = useState(0);

  renderCount.current++;

  return (
    <div>
      <p>Count: {count}</p>
      <p>Renders: {renderCount.current}</p>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}