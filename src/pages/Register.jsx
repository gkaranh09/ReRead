import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import LocationPicker from "../components/Map/LocationPicker";
import { useAuthStore } from "../store/useAuthStore";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [locationObj, setLocationObj] = useState(null);
  const [localError, setLocalError] = useState("");
  const { signup, error, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLocalError("");

    if (!locationObj || !locationObj.lat) {
      return setLocalError("Please select your area on the map.");
    }

    try {
      await signup(
        formData.name,
        formData.email,
        formData.password,
        locationObj.lat,
        locationObj.lng,
        locationObj.area
      );
      navigate("/");
    } catch (err) {
      // Error handled by store
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-base-100 border border-base-300 rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>
      {(error || localError) && <p className="text-red-500 mb-4 text-center">{error || localError}</p>}
      <form onSubmit={handleSignup} className="flex flex-col gap-4">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleInputChange}
          className="input input-bordered w-full"
          required
        />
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

        <div className="mt-2">
          <label className="block mb-2 font-semibold">Your Area for Exchange</label>
          <LocationPicker onLocationSelect={(loc) => setLocationObj(loc)} />
        </div>

        <button type="submit" disabled={isLoading} className="btn btn-primary w-full mt-4">
          {isLoading ? "Checking..." : "Register"}
        </button>
      </form>
    </div>
  );
};

export default Register;
