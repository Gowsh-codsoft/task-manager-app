import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);

      alert("Login Successful!");
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 px-4">
      
      <div className="bg-white/20 backdrop-blur-lg p-8 rounded-3xl shadow-2xl w-full max-w-md">

        <h1 className="text-4xl font-bold text-white text-center mb-2">
          Task Manager
        </h1>

        <p className="text-center text-white/80 mb-8">
          Organize your tasks efficiently
        </p>

        <form onSubmit={handleLogin} className="space-y-4">

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-xl border-none outline-none"
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-xl border-none outline-none"
            required
          />

          <button
            type="submit"
            className="w-full bg-white text-purple-600 font-bold py-3 rounded-xl hover:scale-105 transition duration-300"
          >
            Login
          </button>

          <p className="text-center text-white mt-4">
            Don't have an account?{" "}
            <span
              className="font-bold underline cursor-pointer"
              onClick={() => navigate("/register")}
            >
              Create Account
            </span>
          </p>

        </form>

      </div>

    </div>
  );
}