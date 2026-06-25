import React, { useContext } from "react";
import { FormContext } from "./FormContext";

function StepTwo() {
  const formStuff = useContext(FormContext);

  return (
    <div className="step-content">
      <h3>How can we reach you?</h3>

      <input
        type="text"
        placeholder="Phone number"
        value={formStuff.details.phone}
        onChange={(e) => formStuff.handleChange("phone", e.target.value)}
      />

      <input
        type="text"
        placeholder="Address"
        value={formStuff.details.address}
        onChange={(e) => formStuff.handleChange("address", e.target.value)}
      />

      <input
        type="text"
        placeholder="City"
        value={formStuff.details.city}
        onChange={(e) => formStuff.handleChange("city", e.target.value)}
      />
    </div>
  );
}

export default StepTwo;
