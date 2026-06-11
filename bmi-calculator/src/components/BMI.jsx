import React, { useState } from "react";
import "./BMI.css";
const BMI = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    if (!weight || !height) {
      alert("Please enter weight and height");
      return;
    }

    const bmiValue =
      weight / ((height / 100) * (height / 100));

    setBmi(bmiValue.toFixed(2));

    if (bmiValue < 18.5) {
      setStatus("Underweight");
    } else if (bmiValue < 24.9) {
      setStatus("Normal Weight");
    } else if (bmiValue < 29.9) {
      setStatus("Overweight");
    } else {
      setStatus("Obese");
    }
  };

  const resetData = () => {
    setHeight("");
    setWeight("");
    setBmi("");
    setStatus("");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>BMI Calculator</h1>

        <input
          type="number"
          placeholder="Enter Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />

        <br />

        <input
          type="number"
          placeholder="Enter Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        <br />

        <button onClick={calculateBMI}>
          Calculate BMI
        </button>

        <br />

        <button
          className="reset-button"
          onClick={resetData}>
          Reset
        </button>

        {bmi && (
          <div className="result">
            <h2>Your BMI: {bmi}</h2>
            <h3>{status}</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default BMI;