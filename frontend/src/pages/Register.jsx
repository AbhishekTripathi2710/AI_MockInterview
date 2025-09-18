import React, { useState } from "react";
import '../App.css'
import {
  MDBBtn,
  MDBInput,
} from "mdb-react-ui-kit";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", { name, email, password });
      alert("User registered successfully!");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-blue-100 to-purple-100">
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 w-full max-w-4xl p-6">
        <div className="hidden md:block flex-1">
          <img
            src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw1.webp"
            alt="register form"
            className="w-full rounded-3xl shadow-lg"
            style={{ maxWidth: "400px", margin: "auto" }}
          />
        </div>
        <div className="flex-1">
          <form
            onSubmit={handleRegister}
            className="bg-white bg-opacity-80 backdrop-blur-lg rounded-3xl shadow-xl p-8 flex flex-col items-center"
          >
            <h2 className="text-3xl font-bold mb-6 text-blue-700">Sign up now</h2>
            <div className="w-full mb-4">
              <MDBInput
                wrapperClass="w-full"
                label="Full Name"
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="w-full mb-4">
              <MDBInput
                wrapperClass="w-full"
                label="Email"
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="w-full mb-6">
              <MDBInput
                wrapperClass="w-full"
                label="Password"
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <MDBBtn className="w-full mb-4 bg-gradient-to-r from-blue-500 to-green-500 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:from-green-500 hover:to-blue-500 transition-all duration-300" size="md" type="submit">
              Register
            </MDBBtn>
            <div className="mt-2">
              <span>Already have an account? </span>
              <a href="/login" className="text-blue-600 font-semibold hover:underline">Login</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
