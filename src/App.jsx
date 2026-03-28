import React from "react";
import ExpensiveCalculation from "./components/ExpensiveCalculation";
import CounterParent from "./components/Counter";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Демонстрація мемоізації в React</h1>
      <ExpensiveCalculation />
      <hr />
      <CounterParent />
    </div>
  );
}

export default App;
