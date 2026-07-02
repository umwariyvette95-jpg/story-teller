import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destination = location.state?.from?.pathname || "/";

  const handleChange = (e) => {
    setForm((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    try {
      login(form);
      navigate(destination, { replace: true });
    } catch (authError) {
      setError(authError.message);
    }
  };

  return (
    <main className="mx-auto mt-12 max-w-md px-6">
      <section className="rounded-lg border border-gray-700 bg-gray-800 p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-white">Welcome back</h2>
        <p className="mt-2 text-sm text-gray-400">
          Sign in to add, edit, and manage stories.
        </p>

        {error && (
          <p className="mt-4 rounded bg-red-900 px-3 py-2 text-sm text-red-300">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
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

          <button
            type="submit"
            className="rounded bg-indigo-600 py-2 font-semibold text-white hover:bg-indigo-500"
          >
            Sign In
          </button>
        </form>

        <p className="mt-5 text-sm text-gray-400">
          New here?{" "}
          <Link to="/register" className="font-semibold text-indigo-400 hover:underline">
            Create an account
          </Link>
        </p>
      </section>
    </main>
  );
}

export default Login;
