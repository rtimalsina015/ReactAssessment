import React from "react";

function About(props) {
    console.log(props);
  return (
    <div>
      <h2>{props.titles}</h2>
      <p>{props.contents}</p>
      <h2>{props.title}</h2>
      <p>{props.content}</p>
    </div>
  );
}

export default About;
