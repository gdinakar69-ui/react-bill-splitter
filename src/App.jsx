import { useState } from "react";
import BillInput from "./components/BillInput";
import TipSelector from "./components/TipSelector";
import PeopleInput from "./components/PeopleInput";
import Summary from "./components/Summary";
import "./App.css";

function App() {
  const [bill, setBill] = useState("");
  const [tip, setTip] = useState(10);
  const [people, setPeople] = useState(1);

  const handleReset = () => {
    setBill("");
    setTip(10);
    setPeople(1);
  };

  const hasError =
    bill !== "" && Number(bill) < 0 ||
    Number(people) < 1;

  return (
    <div className="container">
      <h1>Tip & Bill Split Calculator</h1>

      <BillInput bill={bill} setBill={setBill} />

      <TipSelector tip={tip} setTip={setTip} />

      <PeopleInput people={people} setPeople={setPeople} />

      {hasError && (
        <p className="error">
          Please enter a valid bill amount and at least 1 person.
        </p>
      )}

      <Summary bill={bill} tip={tip} people={people} />

      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default App;
