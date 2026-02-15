import React, { useState } from "react";
import { Navigate } from "react-router-dom";

const LoginPage = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [goSignup, setGoSignup] = useState(false);

  const login = () => {
    console.log("Login Email:", email);
    console.log("Login Password:", password);
  };

  if (goSignup) {
    return <Navigate to="/signup" />;
  }

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>

      <h2>Login</h2>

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

      <button onClick={login}>
        Login
      </button>

      <br /><br />

      <button onClick={() => setGoSignup(true)}>
        Signup
      </button>

    </div>
  );

};

export default LoginPage;