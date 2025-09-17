import "./App.css";
import { Drum } from "./components/drum.jsx";
import { Nav } from "./components/nav.jsx";
import { Lessons } from "./components/lessons.jsx"
function App() {

  return (
    <div>
      <Nav />
      <Drum />
      <Lessons />
    </div>
  );
}

export default App;
