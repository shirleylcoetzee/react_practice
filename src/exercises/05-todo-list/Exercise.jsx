import ExerciseLayout from "../../components/ExerciseLayout.jsx";
import YourTurn from "./YourTurn.jsx";
import Solution from "./Solution.jsx";

export default function Exercise() {
  return (
    <ExerciseLayout
      number={5}
      title="TodoList"
      focus="useState + useEffect + derived state"
      brief={
        <ol>
          <li>
            Hold <code>text</code> and <code>todos</code> in state.
          </li>
          <li>
            Persist todos to <code>localStorage</code> with{" "}
            <code>useEffect</code>.
          </li>
          <li>Support add + toggle done, and show how many remain.</li>
        </ol>
      }
      stretch={
        <p style={{ margin: "0.35rem 0 0" }}>
          Add delete, plus All / Active / Done filters. Optional: extract a{" "}
          <code>useLocalStorage</code> custom hook.
        </p>
      }
      YourTurn={YourTurn}
      Solution={Solution}
    />
  );
}
