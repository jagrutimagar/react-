
import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("No user found. Please signup first.");
      return;
    }

    if (storedUser.email === email && storedUser.password === password) {
      alert("Login successful!");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="w-[430px] bg-white p-8 rounded-xl shadow-lg">
      <h2 className="text-3xl font-semibold text-center mb-6">Login</h2>

      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          required
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-500"
        />

        <input
          type="password"
          placeholder="Password"
          required
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-500"
        />

        <button className="w-full p-3 bg-blue-600 text-white rounded-full text-lg font-medium">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
