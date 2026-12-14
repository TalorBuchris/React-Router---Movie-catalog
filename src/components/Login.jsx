import { useState } from "react";
import { useAuth } from "../auth";
import { useNavigate } from "react-router";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");

  function handleLogin() {
    if (!userName.trim()) {
      return;
    } else {
      login(userName);
      navigate("/");
    }
  }

  return (
    <div>
      <label htmlFor="name">Enter your userName.</label>
      <br />
      <input
        id="name"
        type="text"
        placeholder="userName..."
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />
      <br />
      <button onClick={handleLogin} className="btnLogin">Login</button>
    </div>
  );
}

export default Login;
