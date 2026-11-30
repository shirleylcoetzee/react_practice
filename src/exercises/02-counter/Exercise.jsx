import ExerciseLayout from "../../components/ExerciseLayout.jsx";
import YourTurn from "./YourTurn.jsx";
import Solution from "./Solution.jsx";

export default function Exercise() {
  return (
    <ExerciseLayout
      number={2}
      title="Counter"
      focus="State + click events"
      brief={
        <ol>
          <li>
            Track <code>count</code> with <code>useState</code>.
          </li>
          <li>
            Wire <code>+</code>, <code>−</code>, and Reset buttons with{" "}
            <code>onClick</code>.
          </li>
          <li>
            Disable <code>−</code> when the count is already 0.
          </li>
        </ol>
      }
      stretch={
        <p style={{ margin: "0.35rem 0 0" }}>
          Add a step-size number input that controls how much +/− change the
          count.
        </p>
      }
      YourTurn={YourTurn}
      Solution={Solution}
    />
  );
}
