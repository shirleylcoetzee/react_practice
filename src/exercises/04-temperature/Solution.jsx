import { useState } from "react";

function TempInput({ label, value, onChange }) {
  return (
    <label className="row">
      {label}
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

export default function Solution() {
  const [celsius, setCelsius] = useState("");

  const fahrenheit =
    celsius === "" ? "" : String((Number(celsius) * 9) / 5 + 32);

  function setFromFahrenheit(f) {
    if (f === "") {
      setCelsius("");
      return;
    }
    setCelsius(String(((Number(f) - 32) * 5) / 9));
  }

  return (
    <div>
      <TempInput label="°C" value={celsius} onChange={setCelsius} />
      <TempInput label="°F" value={fahrenheit} onChange={setFromFahrenheit} />
    </div>
  );
}
