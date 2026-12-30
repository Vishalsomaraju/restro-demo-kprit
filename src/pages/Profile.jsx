import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { User, LogIn, CheckCircle2, MapPin } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./css/profile.css";

// Converts latitude and longitude into a readable street address
async function getAddressFromLocation(lat, lng) {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`,
  );
  if (!response.ok) {
    throw new Error("Location lookup failed");
  }
  return response.json();
}

function Profile() {
  // Loads the currently signed-in user from browser storage
  const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));

  const [firstName, setFirstName] = useState(
    storedUser?.firstName || storedUser?.name || "",
  );
  const [lastName, setLastName] = useState(storedUser?.lastName || "");
  const [username, setUsername] = useState(storedUser?.username || "");
  const [email, setEmail] = useState(storedUser?.email || "");
  const [phone, setPhone] = useState(storedUser?.phone || "");
  const [address, setAddress] = useState(storedUser?.address || "");
  const [loading, setLoading] = useState(false);

  // Saves changes automatically to browser storage whenever any field updates
  useEffect(() => {
    const current = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!current) return;

    const updatedFields = {
      firstName,
      lastName,
      username,
      email,
      phone,
      address,
    };

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify({ ...current, ...updatedFields }),
    );

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map((user) =>
      user.email === current.email ? { ...user, ...updatedFields } : user,
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    window.dispatchEvent(new Event("userUpdated"));
  }, [firstName, lastName, username, email, phone, address]);

  if (!storedUser) {
    return (
      <div className="profile-page">
        <div className="profile-card profile-empty">
          <div className="profile-eyebrow">
            <User size={14} />
            <span>Profile</span>
          </div>
          <h1 className="profile-title">
            Not <span className="profile-title-italic">signed in</span>
          </h1>
          <p className="profile-subtitle">
            Please sign in to view and update your profile details.
          </p>
          <Link to="/signin" className="profile-btn">
            <LogIn size={15} />
            <span>Sign In</span>
          </Link>
        </div>
      </div>
    );
  }

  // Uses browser GPS to fill in the delivery address
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        try {
          const data = await getAddressFromLocation(lat, lng);
          setAddress(data.display_name || "");
          toast.success("Current location fetched successfully!");
        } catch (error) {
          console.error(error);
          toast.error("Unable to fetch address.");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setLoading(false);
        toast.error("Location permission denied.");
      },
    );
  };

  return (
    <div className="profile-page">
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-eyebrow">
            <User size={14} />
            <span>Member Profile</span>
          </div>
          <h1 className="profile-title">
            Your <span className="profile-title-italic">details</span>
          </h1>
          <p className="profile-subtitle">
            Update your name, contact info, and delivery address.
          </p>
        </div>

        <form className="profile-form" onSubmit={(e) => e.preventDefault()}>
          <div className="profile-row">
            <div className="profile-field">
              <label htmlFor="firstName" className="profile-label">
                First Name
              </label>
              <input
                id="firstName"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name"
                className="profile-input"
              />
            </div>

            <div className="profile-field">
              <label htmlFor="lastName" className="profile-label">
                Last Name
              </label>
              <input
                id="lastName"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last name"
                className="profile-input"
              />
            </div>
          </div>

          <div className="profile-field">
            <label htmlFor="username" className="profile-label">
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              className="profile-input"
            />
          </div>

          <div className="profile-row">
            <div className="profile-field">
              <label htmlFor="email" className="profile-label">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="profile-input"
              />
            </div>

            <div className="profile-field">
              <label htmlFor="phone" className="profile-label">
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="profile-input"
              />
            </div>
          </div>

          <div className="profile-field">
            <label htmlFor="address" className="profile-label">
              Delivery Address
            </label>
            <textarea
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Street, apartment, city, pincode"
              className="profile-textarea"
            />
            <button
              type="button"
              onClick={getCurrentLocation}
              className="profile-location-btn"
            >
              <MapPin size={14} />
              <span>Fetch Current Location</span>
            </button>
          </div>

          <p className="profile-autosave" role="status">
            <CheckCircle2 size={14} />
            <span>Changes save automatically as you type</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Profile;
