import Display from "./components/Display";
import BtnContainer from "./components/BtnContainer";
import "./App.css";
import { useState } from "react";

function App() {
  const charArray = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];

  let [inputValue, setInputValue] = useState("");
  const handleInputValue = (element) => {
    if (element === "C") {
      setInputValue("");
    } else if (element === "=") {
      const newInputValue = eval(inputValue);
      setInputValue(newInputValue);
    } else {
      const newInputValue = inputValue + element;
      setInputValue(newInputValue);
    }
  };

  return (
    <div className="calculator-container">
      <Display inputValue={inputValue}></Display>
      <BtnContainer
        chars={charArray}
        handleInputValue={handleInputValue}
      ></BtnContainer>
    </div>
  );
}

export default App;
