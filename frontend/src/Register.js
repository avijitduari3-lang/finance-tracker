import React, { useState } from "react";
import { Navigate } from "react-router-dom";

const SignupPage = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [goLogin, setGoLogin] = useState(false);

  const signup = () => {
    console.log("Signup Email:", email);
    console.log("Signup Password:", password);
  };

  if (goLogin) {
    return <Navigate to="/" />;
  }

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>

      <h2>Signup</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={signup}>
        Signup
      </button>

      <br /><br />

      <button onClick={() => setGoLogin(true)}>
        Login
      </button>

    </div>
  );

};

export default SignupPage;