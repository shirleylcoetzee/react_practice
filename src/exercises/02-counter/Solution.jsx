import { useState } from "react";

export default function Solution() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <div>
      <p>
        Count: <strong>{count}</strong>
      </p>
      <div className="row">
        <label>
          Step{" "}
          <input
            type="number"
            min={1}
            value={step}
            onChange={(e) => setStep(Number(e.target.value) || 1)}
            style={{ width: 64 }}
          />
        </label>
      </div>
      <div className="row">
        <button onClick={() => setCount(count + step)}>+</button>
        <button
          className="secondary"
          disabled={count <= 0}
          onClick={() => setCount(Math.max(0, count - step))}
        >
          −
        </button>
        <button className="secondary" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}
