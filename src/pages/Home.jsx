import { Link } from "react-router-dom";

const exercises = [
  {
    path: "/01-greeting",
    title: "GreetingCard",
    focus: "Components + props",
  },
  {
    path: "/02-counter",
    title: "Counter",
    focus: "State + click events",
  },
  {
    path: "/03-name-form",
    title: "NameForm",
    focus: "Controlled inputs + submit",
  },
  {
    path: "/04-temperature",
    title: "TemperatureConverter",
    focus: "Lifting state / props down, events up",
  },
  {
    path: "/05-todo-list",
    title: "TodoList",
    focus: "useState + useEffect + derived state",
  },
];

export default function Home() {
  return (
    <section className="panel">
      <h1>React drills</h1>
      <p className="muted">
        Work left-to-right in each exercise: fill in{" "}
        <code>YourTurn.jsx</code>, then compare with{" "}
        <code>Solution.jsx</code>.
      </p>
      <ul className="exercise-list">
        {exercises.map((ex, i) => (
          <li key={ex.path}>
            <Link to={ex.path}>
              <strong>
                {i + 1}. {ex.title}
              </strong>
              <span className="muted">{ex.focus}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
