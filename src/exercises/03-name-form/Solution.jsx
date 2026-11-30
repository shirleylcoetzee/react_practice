import { useState } from "react";

export default function Solution() {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    setSubmitted(trimmed);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="row">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
        />
        <button type="submit" disabled={!name.trim()}>
          Save
        </button>
      </div>
      <p className="muted">{name.length} characters</p>
      {submitted ? <p>Saved: {submitted}</p> : null}
    </form>
  );
}
