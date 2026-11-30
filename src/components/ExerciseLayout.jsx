export default function ExerciseLayout({
  number,
  title,
  focus,
  brief,
  stretch,
  YourTurn,
  Solution,
}) {
  return (
    <section className="panel">
      <p className="muted">
        Exercise {number} · {focus}
      </p>
      <h1>{title}</h1>

      <div className="brief">
        <strong>Your brief</strong>
        {brief}
        {stretch ? (
          <>
            <strong style={{ display: "block", marginTop: "0.75rem" }}>
              Stretch
            </strong>
            {stretch}
          </>
        ) : null}
      </div>

      <div className="workspace split">
        <div>
          <h3>Your turn</h3>
          <div className="stub-box">
            <YourTurn />
          </div>
        </div>
        <div>
          <h3>Reference solution</h3>
          <div className="solution-box">
            <Solution />
          </div>
        </div>
      </div>
    </section>
  );
}
