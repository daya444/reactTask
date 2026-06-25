import React, { useContext } from "react";
import { FormContext } from "./FormContext";
import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
import StepThree from "./StepThree";

function Wizard() {
  const formStuff = useContext(FormContext);

  function renderCurrentStep() {
    if (formStuff.step === 1) {
      return <StepOne />;
    } else if (formStuff.step === 2) {
      return <StepTwo />;
    } else {
      return <StepThree />;
    }
  }

  return (
    <div className="wizard-box">
      <div className="step-dots">
        <span className={formStuff.step === 1 ? "dot active" : "dot"}>1</span>
        <span className={formStuff.step === 2 ? "dot active" : "dot"}>2</span>
        <span className={formStuff.step === 3 ? "dot active" : "dot"}>3</span>
      </div>

      {renderCurrentStep()}

      <div className="nav-buttons">
        <button onClick={formStuff.goBack} disabled={formStuff.step === 1}>
          Back
        </button>
        <button onClick={formStuff.goNext} disabled={formStuff.step === 3}>
          Next
        </button>
      </div>
    </div>
  );
}

export default Wizard;