import "./App.css";
import { BasicMapList } from "./Components/BasicMapList";
import { BasicMapLoop } from "./Components/BasicMapLoop";
import { ConditionalRendering } from "./Components/ConditionalList";
import { GetDataAndDisplay } from "./Components/GetDataAndDisplay";

function App() {
  return (
    <>
      <BasicMapLoop />
      <BasicMapList />
      <ConditionalRendering /> 
      <GetDataAndDisplay />
    </>
  );
}

export default App;
