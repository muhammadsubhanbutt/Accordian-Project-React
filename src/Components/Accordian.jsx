import React, { useState } from "react";
import accordionData from "./AccordianData";
import "./Accordian.css";
function Accordian() {
  const [accordian, setAccordian] = useState(null);
  const [multiple, setMultiple] = useState(false);
  const [multipleSelected, setMultipleSelected] = useState([]);

  const AccordianSet = (id) => {
    console.log(id);
    console.log(accordian);
    setAccordian(id === accordian ? null : id);
  };
  const multipleselected = (id) => {
    let cpyMultiple = [...multipleSelected];
    // console.log(cpyMultiple);
    const findIndex = cpyMultiple.indexOf(id);

    findIndex === -1 ? cpyMultiple.push(id) : cpyMultiple.splice(findIndex, 1);
    setMultipleSelected(cpyMultiple);
    console.log(multipleSelected);
  };
  return (
    <div className="accordian-container">
      <button onClick={() => setMultiple(!multiple)}>
        Enable Multiple Selection
      </button>
      {accordionData.map((dataItem) => (
        <div className="div" key={dataItem.id}>
          <div
            onClick={
              multiple
                ? () => multipleselected(dataItem.id)
                : () => AccordianSet(dataItem.id)
            }
          >
            <div>{dataItem.question} </div>
            <span>+</span>
          </div>

          <div className="answer">
            {multiple ? (
              multipleSelected.indexOf(dataItem.id) !== -1 && (
                <div>{dataItem.answer}</div>
              )
            ) : dataItem.id === accordian ? (
              <div>{dataItem.answer}</div>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}
// multipleSelected.indexOf(dataItem.id) &&
export default Accordian;
