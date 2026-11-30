function GreetingCard({ name, role, accentColor = "#0f766e" }) {
  return (
    <article style={{ borderLeft: `4px solid ${accentColor}`, paddingLeft: 12 }}>
      <h2 style={{ margin: "0 0 0.25rem", fontSize: "1.1rem" }}>Hello, {name}</h2>
      <p style={{ margin: 0 }} className="muted">
        {role}
      </p>
    </article>
  );
}

export default function Solution() {
  return (
    <div style={{ display: "grid", gap: "0.75rem" }}>
      <GreetingCard name="Ada" role="Engineer" />
      <GreetingCard name="Grace" role="Scientist" accentColor="#9a3412" />
    </div>
  );
}
