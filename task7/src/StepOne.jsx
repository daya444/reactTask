import React, { useContext } from "react";
import { FormContext } from "./FormContext";

function StepOne() {
  const formStuff = useContext(FormContext);

  return (
    <div className="step-content">
      <h3>Who are you?</h3>

      <input
        type="text"
        placeholder="Full name"
        value={formStuff.details.name}
        onChange={(e) => formStuff.handleChange("name", e.target.value)}
      />

      <input
        type="email"
        placeholder="Email address"
        value={formStuff.details.email}
        onChange={(e) => formStuff.handleChange("email", e.target.value)}
      />
    </div>
  );
}

export default StepOne;