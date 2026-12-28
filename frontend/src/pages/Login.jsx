import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 function handleLogin(event) {
  event.preventDefault()

  console.log('Selected Role:', role)
  console.log('Email:', email)

  alert('Login UI is ready. Backend authentication is not connected yet.')
}
  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div
        className="card shadow-sm p-4"
        style={{ width: "100%", maxWidth: "420px" }}
      >
        <h2 className="text-center mb-2">Welcome Back</h2>
        <p className="text-center text-muted mb-4">
          Login to your examination portal
        </p>

      <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Login As</label>
            <select
              className="form-select"
              required
              value={role}
              onChange={(event) => setRole(event.target.value)}
            >
              <option value="" disabled>
                Select your role
              </option>
              <option value="STUDENT">Student</option>
              <option value="TEACHER">Teacher</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>

        <p className="text-center text-muted mt-4 mb-0">
          Don't have an account? <Link to="/signup">Signup</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
