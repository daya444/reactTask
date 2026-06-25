import React, { createContext, useState } from "react";

export const FormContext = createContext();

const blankForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
};

export function FormProvider(props) {
  const [details, setDetails] = useState(blankForm);
  const [step, setStep] = useState(1);

  function handleChange(key, val) {
    const updated = { ...details };
    updated[key] = val;
    setDetails(updated);
  }

  function goNext() {
    if (step < 3) {
      setStep(step + 1);
    }
  }

  function goBack() {
    if (step > 1) {
      setStep(step - 1);
    }
  }

  const value = { details, handleChange, step, goNext, goBack };

  return <FormContext.Provider value={value}>{props.children}</FormContext.Provider>;
}