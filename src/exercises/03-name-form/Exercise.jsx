import ExerciseLayout from "../../components/ExerciseLayout.jsx";
import YourTurn from "./YourTurn.jsx";
import Solution from "./Solution.jsx";

export default function Exercise() {
  return (
    <ExerciseLayout
      number={3}
      title="NameForm"
      focus="Controlled inputs + submit events"
      brief={
        <ol>
          <li>
            Keep the input value in state (<code>value</code> +{" "}
            <code>onChange</code>).
          </li>
          <li>
            On submit, call <code>preventDefault</code> and show{" "}
            <code>Saved: …</code>.
          </li>
          <li>Do not save when the name is empty / whitespace.</li>
        </ol>
      }
      stretch={
        <p style={{ margin: "0.35rem 0 0" }}>
          Show a live character count under the input.
        </p>
      }
      YourTurn={YourTurn}
      Solution={Solution}
    />
  );
}
