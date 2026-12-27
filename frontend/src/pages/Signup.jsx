import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom'

function Signup() {
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate()

 function handleSignup(event) {
  event.preventDefault()

  console.log('Role:', role)
  console.log('Name:', name)
  console.log('Email:', email)

  alert('Signup UI is ready. Backend registration is not connected yet.')

  navigate('/login')
}

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div
        className="card shadow-sm p-4"
        style={{ width: "100%", maxWidth: "450px" }}
      >
        <h2 className="text-center mb-2">Create Account</h2>

        <p className="text-center text-muted mb-4">
          Register for the examination portal
        </p>

        <form onSubmit={handleSignup}>
          <div className="mb-3">
            <label className="form-label">Register As</label>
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
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your full name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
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

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Create a password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Sign Up
          </button>
        </form>

        <p className="text-center text-muted mt-4 mb-0">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
