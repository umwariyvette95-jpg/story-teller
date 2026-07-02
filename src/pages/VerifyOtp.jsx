import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function VerifyOtp() {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const stored = JSON.parse(sessionStorage.getItem("pending_registration") || "null");

  if (!stored) {
    navigate("/register", { replace: true });
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (otp !== stored.otp) {
      setError("Invalid OTP. Please try again.");
      return;
    }

    try {
      register(stored.form);
      sessionStorage.removeItem("pending_registration");
      navigate("/login", { replace: true });
    } catch (authError) {
      setError(authError.message);
    }
  };

  return (
    <main className="mx-auto mt-12 max-w-md px-6">
      <section className="rounded-lg border border-gray-700 bg-gray-800 p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-white">Verify your account</h2>
        <p className="mt-2 text-sm text-gray-400">
          Enter the 6-digit code to complete registration.
        </p>

        <div className="mt-4 rounded bg-indigo-900 px-4 py-3 text-sm text-indigo-200">
          Your OTP code: <span className="font-bold tracking-widest text-white">{stored.otp}</span>
        </div>

        {error && (
          <p className="mt-4 rounded bg-red-900 px-3 py-2 text-sm text-red-300">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm font-medium text-gray-300">
            OTP Code
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="Enter 6-digit code"
              required
              maxLength={6}
              className="rounded border border-gray-700 bg-gray-900 px-4 py-2 text-white font-normal tracking-widest placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </label>

          <button
            type="submit"
            className="rounded bg-indigo-600 py-2 font-semibold text-white hover:bg-indigo-500"
          >
            Verify OTP
          </button>
        </form>

        <button
          onClick={() => navigate("/register")}
          className="mt-4 text-sm text-gray-400 hover:text-white hover:underline"
        >
          ← Back to Register
        </button>
      </section>
    </main>
  );
}

export default VerifyOtp;
