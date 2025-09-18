import "./App.css";
import { Drum } from "./components/drum.jsx";
import { Nav } from "./components/nav.jsx";
import { Lessons } from "./components/lessons.jsx";
function App() {
  const lessons = [
    {
      course: "Beginner",
      description: "Drum pad set up, practice routine",
    },
    { course: "Beginner", description: "Drum set review, tuning" },
    {
      course: "Intermediate",
      description: "First song on the set, fills",
    },
    {
      course: "Intermediate",
      description: "Playing in different time signatures",
    },
    {
      course: "Advanced",
      description: "Exploring different styles/sounds",
    },
  ];
  return (
    <div>
      <Nav />
      <Drum />
      <Lessons lessons={lessons}/>
    </div>
  );
}

export default App;
