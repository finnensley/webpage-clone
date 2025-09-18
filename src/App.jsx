import "./App.css";
import { Drum } from "./components/drum.jsx";
import { Nav } from "./components/nav.jsx";
import { Lessons } from "./components/lessons.jsx";
function App() {
  const lessons = [
    {
      id: 1,
      course: "Beginner",
      description: "Drum pad set up, practice routine",
    },
    { id: 2, course: "Beginner", description: "Drum set review, tuning" },
    {
      id: 3,
      course: "Intermediate",
      description: "First song on the set, fills",
    },
    {
      id: 4,
      course: "Intermediate",
      description: "Playing in different time signatures",
    },
    {
      id: 5,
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
