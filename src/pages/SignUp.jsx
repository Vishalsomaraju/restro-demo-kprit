import React from "react";
import { useForm } from "react-hook-form";
import { UserPlus } from "lucide-react";
import "./css/signup.css";

function SignUp() {
  // Sets up form handling so we can read what the user types and clear the form afterward
  const { register, handleSubmit, reset } = useForm();

  // Runs when the user clicks Sign Up: checks passwords and saves the new account in browser storage
  let signUpLogic = (userdata) => {
    // Stops and warns the user if the two password boxes do not match
    if (userdata.password !== userdata.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Loads existing registered users from browser storage (or starts an empty list)
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Adds the new user to the list
    users.push(userdata);

    // Saves the updated user list back into browser storage
    localStorage.setItem("users", JSON.stringify(users));
    alert("Sign Up successful!");
    reset();
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <div className="signup-header">
          <div className="signup-eyebrow">
            <UserPlus size={14} />
            <span>Member Account</span>
          </div>
          <h1 className="signup-title">
            Create <span className="signup-title-italic">Sign Up</span>
          </h1>
          <p className="signup-subtitle">
            Join Coral Cove for faster table orders and seasonal updates.
          </p>
        </div>

        <form onSubmit={handleSubmit(signUpLogic)} className="signup-form">
          <div className="signup-row">
            <div className="signup-field">
              <label htmlFor="firstName" className="signup-label">
                First Name
              </label>
              <input
                id="firstName"
                type="text"
                placeholder="First name"
                className="signup-input"
                {...register("firstName", { required: true })}
              />
            </div>

            <div className="signup-field">
              <label htmlFor="lastName" className="signup-label">
                Last Name
              </label>
              <input
                id="lastName"
                type="text"
                placeholder="Last name"
                className="signup-input"
                {...register("lastName", { required: true })}
              />
            </div>
          </div>

          <div className="signup-field">
            <label htmlFor="username" className="signup-label">
              Username
            </label>
            <input
              id="username"
              type="text"
              placeholder="Enter username"
              className="signup-input"
              {...register("username", { required: true })}
            />
          </div>

          <div className="signup-field">
            <label htmlFor="email" className="signup-label">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter email address"
              className="signup-input"
              {...register("email", { required: true })}
            />
          </div>

          <div className="signup-field">
            <label htmlFor="password" className="signup-label">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter password"
              className="signup-input"
              {...register("password", { required: true })}
            />
          </div>

          <div className="signup-field">
            <label htmlFor="confirmPassword" className="signup-label">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm password"
              className="signup-input"
              {...register("confirmPassword", { required: true })}
            />
          </div>

          <button type="submit" className="signup-btn">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
