import React from "react";
import Heading from "./Heading";
import About from "./About";

function App() {
  let title = "About React";
  let para = "React is a JavaScript library for building user interfaces. It makes UI development easier by using components.";
  return (
    <div>
      {/* Heading Component */}
      <Heading />
      <About titles = {title} contents = {para} />
      <About title = "Why Learn React" content = "React is one of the most popular front-end libraries, widely used in the industry, and has a large supportive community." />

    </div>
  )
}

export default App;

