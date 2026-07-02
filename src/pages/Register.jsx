import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
      sessionStorage.setItem("pending_registration", JSON.stringify({ form, otp: generatedOtp }));
      navigate("/verify-otp");
    } catch (authError) {
      setError(authError.message);
    }
  };

  return (
    <main className="mx-auto mt-12 max-w-md px-6">
      <section className="rounded-lg border border-gray-700 bg-gray-800 p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-white">Create account</h2>
        <p className="mt-2 text-sm text-gray-400">
          Register once, then manage your stories from this browser.
        </p>

        {error && (
          <p className="mt-4 rounded bg-red-900 px-3 py-2 text-sm text-red-300">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm font-medium text-gray-300">
            Name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="rounded border border-gray-700 bg-gray-900 px-4 py-2 text-white font-normal placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-gray-300">
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              className="rounded border border-gray-700 bg-gray-900 px-4 py-2 text-white font-normal placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-gray-300">
            Password
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              className="rounded border border-gray-700 bg-gray-900 px-4 py-2 text-white font-normal placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-gray-300">
            Confirm password
            <input
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
              className="rounded border border-gray-700 bg-gray-900 px-4 py-2 text-white font-normal placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </label>

          <button
            type="submit"
            className="rounded bg-indigo-600 py-2 font-semibold text-white hover:bg-indigo-500"
          >
            Create Account
          </button>
        </form>

        <p className="mt-5 text-sm text-gray-400">
          Already registered?{" "}
          <Link to="/login" className="font-semibold text-indigo-400 hover:underline">
            Sign in
          </Link>
        </p>
      </section>
    </main>
  );
}

export default Register;
