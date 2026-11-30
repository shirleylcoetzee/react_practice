import ExerciseLayout from "../../components/ExerciseLayout.jsx";
import YourTurn from "./YourTurn.jsx";
import Solution from "./Solution.jsx";

export default function Exercise() {
  return (
    <ExerciseLayout
      number={4}
      title="TemperatureConverter"
      focus="Lifting state (props down, events up)"
      brief={
        <ol>
          <li>
            Keep temperature state in the parent (e.g. celsius).
          </li>
          <li>
            Create a presentational <code>TempInput</code> that only receives{" "}
            <code>label</code>, <code>value</code>, and <code>onChange</code>.
          </li>
          <li>Editing either °C or °F should update the other field.</li>
        </ol>
      }
      stretch={
        <p style={{ margin: "0.35rem 0 0" }}>
          Add a Reset button that clears both fields.
        </p>
      }
      YourTurn={YourTurn}
      Solution={Solution}
    />
  );
}
