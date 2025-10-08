
import { useState } from "react";


// Ternary Style Conditional Rendering
// MyItems should be an Array with Objects here to make each link accessible.

export function ConditionalRendering() {
  const [isVisible, SetIsVisible] = useState(false);
  const myItems = ["Skiing", "Badminton", "Hocky", "Football",]
  return (
    <div>
      <button onClick={function () {SetIsVisible(!isVisible)}}>Sports</button>
      {isVisible ? myItems.map(function(item){
        return(<a className="sport-items">{item}</a>)
      }) : null}
    </div>
  );
}

// && 

