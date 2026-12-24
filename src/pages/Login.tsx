import { useState } from "react";

export default function Login({
  onLogin,
}: {
  onLogin: (username: string) => void;
}) {
  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit() {
    setError("");
    try {
      const res = await fetch(
        `http://localhost:5000/api/auth/${isSignup ? "signup" : "login"}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: username.trim(), password }),
        },
      );
      const data = await res.json();
      if (!res.ok) return setError(data.error);
      localStorage.setItem("userId", String(data.id));
      onLogin(data.username);
    } catch {
      setError("Can't reach the server. Is it running?");
    }
  }
  return (
    <div className="login">
      <h2>{isSignup ? "Create account" : "Log in"}</h2>
      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <button disabled={!username.trim() || !password} onClick={submit}>
        {isSignup ? "Sign up" : "Log in"}
      </button>
      <button onClick={() => setIsSignup(!isSignup)}>
        {isSignup ? "Have an account? Log in" : "New here? Sign up"}
      </button>
    </div>
  );
}
