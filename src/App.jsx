import "./App.css";
import ProfileCard from "./Components/ProfileCard";
import TaskList from "./Components/TaskList";
import ColorfulText from "./Components/ColorfulText";
import ClickCounter from "./Components/ClickCounter";

function App() {
  const tasks = ["Wake up", "Brush teeth", "Learn React", "Have lunch"];

  const handleClick = () => {
    console.log("Button Clicked");
  };

  return (
    <div className="container">
      <h1>Mini Projects DAY 4</h1>

      <ProfileCard name="Vetri" age={22} city="Chennai" />

      <TaskList tasks={tasks} />

      <ColorfulText text="Hello React!" color="blue" />

      <ClickCounter onButtonClick={handleClick} />
    </div>
  );
}

export default App;
