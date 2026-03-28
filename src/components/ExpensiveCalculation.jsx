import React, { useState, useMemo } from "react";

function ExpensiveCalculation() {
  const [number, setNumber] = useState(1);
  const [dummy, setDummy] = useState(false);

  const factorial = useMemo(() => {
    console.log("Обчислюю факторіал...");
    const calcFactorial = (n) => {
      return n <= 1 ? 1 : n * calcFactorial(n - 1);
    };
    return calcFactorial(number);
  }, [number]);

  return (
    <div>
      <h2>Важке обчислення (факторіал)</h2>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(parseInt(e.target.value))}
      />
      <p>Факторіал: {factorial}</p>
      <button onClick={() => setDummy(!dummy)}>
        Викликати ререндер (без зміни числа)
      </button>
    </div>
  );
}

export default ExpensiveCalculation;
