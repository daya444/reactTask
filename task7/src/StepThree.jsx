import React, { useContext } from "react";
import { FormContext } from "./FormContext";

function StepThree() {
  const formStuff = useContext(FormContext);
  const d = formStuff.details;

  return (
    <div className="step-content">
      <h3>Review your details</h3>

      <ul className="review-list">
        <li>Name: {d.name || "-"}</li>
        <li>Email: {d.email || "-"}</li>
        <li>Phone: {d.phone || "-"}</li>
        <li>Address: {d.address || "-"}</li>
        <li>City: {d.city || "-"}</li>
      </ul>
    </div>
  );
}

export default StepThree;