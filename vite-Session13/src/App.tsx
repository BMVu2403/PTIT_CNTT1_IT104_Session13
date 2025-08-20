import "./App.css";
import Exercise01 from "./components/PTIT_CNTT1_IT104_Session13_Bai01/Exercises01";
import Exercise02 from "./components/PTIT_CNTT1_IT104_Session13_Bai02/Exercise02";
import Exercise03 from "./components/PTIT_CNTT1_IT104_Session13_Bai03/Exercise03";
import Parent_Comp_Bai04 from "./components/PTIT_CNTT1_IT104_Session13_Bai04/Parent_Comp";
import Parent_Comp_Bai05 from "./components/PTIT_CNTT1_IT104_Session13_Bai05/Parent_Comp";
import ListPost from "./components/PTIT_CNTT1_IT104_Session13_Bai06/ListPost";
import App_Bai07 from "./components/PTIT_CNTT1_IT104_Session13_Bai07/App";
import Todolist from "./components/PTIT_CNTT1_IT104_Session13_Bai08/Todolist";

function App() {
  return (
    <div className="app-container">
      <Exercise01 />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <Exercise02 />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <Exercise03 />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <Parent_Comp_Bai04 />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <Parent_Comp_Bai05 />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <ListPost />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <App_Bai07 />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <Todolist />
    </div>
  );
}

export default App;
