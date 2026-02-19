import { useState } from "react";
import "./Form.css";

export default function App() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const validateStep1 = () => {
    if (name.length < 2) {
      setError("Name must be at least 2 characters");
      return false;
    }
    setError("");
    return true;
  };

  const validateStep2 = () => {
    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return false;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }
    setError("");
    return true;
  };

  const nextStep = () => {
    if (step === 1 && validateStep1()) setStep(2);
    if (step === 2 && validateStep2()) setStep(3);
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Login</h2>

        {/* STEP 1: NAME */}
        {step === 1 && (
          <>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            {error && <p className="error">{error}</p>}

            <button onClick={nextStep}>Next</button>
          </>
        )}

        {/* STEP 2: EMAIL + PASSWORD */}
        {step === 2 && (
          <>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ marginTop: "12px" }}
            />

            {error && <p className="error">{error}</p>}

            <button onClick={nextStep}>Login</button>
          </>
        )}

        {/* STEP 3: SUCCESS */}
        {step === 3 && (
          <div style={{ textAlign: "center" }}>
            <h3 style={{ color: "#4CAF50" }}>✔ Login Successful</h3>
            <p>Welcome, <strong>{name}</strong></p>
            <p>{email}</p>
          </div>
        )}
      </div>
    </div>
  );
}