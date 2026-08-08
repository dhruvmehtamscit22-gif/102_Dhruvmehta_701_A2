import FunctionComponent from "./components/FunctionComponent";
import BasicFeatures from "./components/BasicFeatures";
import Counter from "./components/Counter";
import StateRef from "./components/StateRef";
import DigitalClock from "./components/DigitalClock";
import ManualValidation from "./components/ManualValidation";
import LibraryValidation from "./components/LibraryValidation";
import Employees from "./components/Employees";
import Students from "./components/Students";
import Todo from "./components/Todo";

function App() {
    return (
        <div>
            <h1>React Assignment</h1>

            <FunctionComponent />
            <BasicFeatures />
            <Counter />
            <StateRef />
            <DigitalClock />
            <ManualValidation />
            <LibraryValidation />
            <Employees />
            <Students />
            <Todo />
        </div>  
    );

    <button className="btn btn-primary">
    Bootstrap Button
</button>
}

export default App;