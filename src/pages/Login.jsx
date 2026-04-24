import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const { login, updateLiveLocation, error, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const syncLiveLocation = async () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const res = await axios.get(`http://localhost:5005/location/reverse?lat=${latitude}&lon=${longitude}`);
            const area = res.data?.data?.features?.[0]?.properties?.formatted || "Unknown Location";
            await updateLiveLocation(latitude, longitude, area);
            console.log("Live location updated");
          } catch (err) {
            console.error("Failed to update background location", err);
          }
        },
        (error) => {
          console.log("Location access denied or failed, using database default location.", error);
        }
      );
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(formData.email, formData.password);
      syncLiveLocation();
      navigate("/");
    } catch (err) {
      // Error is handled by store natively
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-base-100 border border-base-300 rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold text-center mb-6">Welcome Back</h2>
      {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleInputChange}
          className="input input-bordered w-full"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleInputChange}
          className="input input-bordered w-full"
          required
        />
        <button type="submit" disabled={isLoading} className="btn btn-primary w-full mt-4">
          {isLoading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
