import React, { useState } from "react";
import '../App.css'
import {
  MDBBtn,
  MDBInput,
} from "mdb-react-ui-kit";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      alert("Login successful!");
      window.location.href = "/";
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 w-full max-w-4xl p-6">
        <div className="hidden md:block flex-1">
          <img
            src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.webp"
            alt="login form"
            className="w-full rounded-3xl shadow-lg"
            style={{ maxWidth: "400px", margin: "auto" }}
          />
        </div>
        <div className="flex-1">
          <form
            onSubmit={handleLogin}
            className="bg-white bg-opacity-80 backdrop-blur-lg rounded-3xl shadow-xl p-8 flex flex-col items-center"
          >
            <h2 className="text-3xl font-bold mb-6 text-purple-700">Login</h2>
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
            <MDBBtn className="w-full mb-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:from-pink-500 hover:to-purple-500 transition-all duration-300" size="md" type="submit">
              Login
            </MDBBtn>
            <div className="mt-2">
              <span>Don't have an account? </span>
              <a href="/register" className="text-purple-600 font-semibold hover:underline">Register</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
