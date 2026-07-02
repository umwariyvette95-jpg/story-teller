import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createStory } from "../services/storyService";

function AddStory() {
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await createStory({ authorName, content });
      alert("Story Created!");
      navigate("/");
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Failed to create story.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-white">Add New Story</h2>
      {error && (
        <p className="mb-4 rounded bg-red-900 px-3 py-2 text-sm text-red-300">{error}</p>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          placeholder="Author Name"
          required
          className="bg-gray-800 border border-gray-700 text-white rounded px-4 py-2 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your story..."
          required
          rows={6}
          className="bg-gray-800 border border-gray-700 text-white rounded px-4 py-2 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white py-2 rounded hover:bg-indigo-500 font-semibold disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Story"}
        </button>
      </form>
    </div>
  );
}

export default AddStory;
