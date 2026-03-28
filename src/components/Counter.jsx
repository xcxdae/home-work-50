import React, { useState, useCallback } from "react";

function Counter({ onClick }) {
  console.log("Рендер Counter");
  return <button onClick={onClick}>Збільшити лічильник</button>;
}

function CounterParent() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div>
      <h2>Лічильник з useCallback</h2>
      <p>Значення: {count}</p>
      <Counter onClick={increment} />
    </div>
  );
}

export default CounterParent;
