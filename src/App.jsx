import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Exercise1 from "./exercises/01-greeting/Exercise.jsx";
import Exercise2 from "./exercises/02-counter/Exercise.jsx";
import Exercise3 from "./exercises/03-name-form/Exercise.jsx";
import Exercise4 from "./exercises/04-temperature/Exercise.jsx";
import Exercise5 from "./exercises/05-todo-list/Exercise.jsx";

export default function App() {
  return (
    <div className="shell">
      <nav className="nav">
        <Link className="brand" to="/">
          React Practice
        </Link>
        <Link to="/01-greeting">1 · Props</Link>
        <Link to="/02-counter">2 · State</Link>
        <Link to="/03-name-form">3 · Events</Link>
        <Link to="/04-temperature">4 · Lift state</Link>
        <Link to="/05-todo-list">5 · Hooks</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/01-greeting" element={<Exercise1 />} />
        <Route path="/02-counter" element={<Exercise2 />} />
        <Route path="/03-name-form" element={<Exercise3 />} />
        <Route path="/04-temperature" element={<Exercise4 />} />
        <Route path="/05-todo-list" element={<Exercise5 />} />
      </Routes>
    </div>
  );
}
