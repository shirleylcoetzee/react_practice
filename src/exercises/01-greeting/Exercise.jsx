import ExerciseLayout from "../../components/ExerciseLayout.jsx";
import YourTurn from "./YourTurn.jsx";
import Solution from "./Solution.jsx";

export default function Exercise() {
  return (
    <ExerciseLayout
      number={1}
      title="GreetingCard"
      focus="Components + props"
      brief={
        <ol>
          <li>
            Create a <code>GreetingCard</code> component that takes{" "}
            <code>name</code> and <code>role</code> props.
          </li>
          <li>Render at least two cards with different data.</li>
        </ol>
      }
      stretch={
        <p style={{ margin: "0.35rem 0 0" }}>
          Add an optional <code>accentColor</code> prop and use it as a left
          border colour.
        </p>
      }
      YourTurn={YourTurn}
      Solution={Solution}
    />
  );
}
