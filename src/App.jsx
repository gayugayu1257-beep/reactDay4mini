import React from "react";
import "./App.css";

// Import Mini Projects
import Mini1 from "./component/miniprojectday3/mini1";
import Mini2 from "./component/miniprojectday3/mini2";
import Mini3 from "./component/miniprojectday3/mini3";
import Mini4 from "./component/miniprojectday3/mini4";

// 1. Functional Component
function Welcome() {
  return <h1>Welcome to React!</h1>;
}

// 2. Functional Component with Static Text
function Learning() {
  return <p>Learning React is fun!</p>;
}

// 3. Multiple Functional Components
function Msg1() {
  return <p>Message 1: Hello!</p>;
}

function Msg2() {
  return <p>Message 2: How are you?</p>;
}

function Msg3() {
  return <p>Message 3: React Rocks!</p>;
}

// 4–5. Class Components
class ClassOne extends React.Component {
  render() {
    return <h2>This is a Class Component</h2>;
  }
}

class ClassTwo extends React.Component {
  render() {
    return <p>Hello from Class Component!</p>;
  }
}

// 7–8. Counter Component
class Counter extends React.Component {
  constructor() {
    super();
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <h3>Counter: {this.state.count}</h3>
        <button onClick={this.increment}>Increase</button>
      </div>
    );
  }
}

// 9. Inline CSS
function StyledText() {
  const styleObj = { color: "blue", fontSize: "20px" };
  return <p style={styleObj}>This is styled using inline CSS!</p>;
}

// 10. External CSS
function ExternalStyled() {
  return <h3 className="externalText">This text is styled from App.css</h3>;
}

// 11. Conditional Rendering
function ConditionDemo() {
  const show = true;
  return <div>{show && <p>React is Cool!</p>}</div>;
}

// 12. Nested Components
function ParentComponent() {
  return (
    <div>
      <h3>Parent Component</h3>
      <ChildComponent />
    </div>
  );
}

function ChildComponent() {
  return <p>I am inside the parent component!</p>;
}

// 13. Lifecycle Demo
class LifeCycleDemo extends React.Component {
  componentDidMount() {
    console.log("LifeCycleDemo Mounted!");
  }

  render() {
    return <h3>Lifecycle Demo Component Loaded</h3>;
  }
}

// ⭐ FINAL APP COMPONENT ⭐
export default function App() {
  return (
    <div>
      {/* 13 Tasks */}
      <Welcome />
      <Learning />

      <Msg1 />
      <Msg2 />
      <Msg3 />

      <ClassOne />
      <ClassTwo />

      <Counter />

      <StyledText />
      <ExternalStyled />

      <ConditionDemo />

      <ParentComponent />

      <LifeCycleDemo />

      <hr />

      
      <Mini1 />
      <Mini2 />
      <Mini3 />
      <Mini4 />
    </div>
  );
}
