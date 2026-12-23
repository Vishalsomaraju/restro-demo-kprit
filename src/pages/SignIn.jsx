import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import "./css/signin.css";

function SignIn() {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  let loginLogics = (loginData) => {
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email && user.password === loginData.password,
    );

    if (validUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));
      reset();
      navigate("/veg");
      window.location.reload();
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="signin-page">
      <div className="signin-card">
        <div className="signin-header">
          <div className="signin-eyebrow">
            <LogIn size={14} />
            <span>Member Access</span>
          </div>
          <h1 className="signin-title">
            Welcome <span className="signin-title-italic">Back</span>
          </h1>
          <p className="signin-subtitle">
            Sign in to continue your Coral Cove table order.
          </p>
        </div>

        <form onSubmit={handleSubmit(loginLogics)} className="signin-form">
          <div className="signin-field">
            <label htmlFor="email" className="signin-label">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter email address"
              className="signin-input"
              {...register("email", { required: true })}
            />
          </div>

          <div className="signin-field">
            <label htmlFor="password" className="signin-label">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter password"
              className="signin-input"
              {...register("password", { required: true })}
            />
          </div>

          <button type="submit" className="signin-btn">
            Sign In
          </button>
        </form>

        <p className="signin-footer-link">
          Don&apos;t have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export default SignIn;
