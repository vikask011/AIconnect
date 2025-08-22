import React, { useState } from "react";
import ReactMarkdown from "react-markdown";

function Dashboard() {
  const [username, setUsername] = useState("");
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchReadmes = async () => {
    if (!username) {
      setError("⚠️ Please enter a GitHub username");
      return;
    }

    // Clean the username (strip "github.com/")
    const cleanUsername = username
      .replace("https://github.com/", "")
      .replace("http://github.com/", "")
      .replace("github.com/", "")
      .trim();

    setLoading(true);
    setError("");
    setRepos([]);

    try {
      const res = await fetch(`http://localhost:5000/api/github/${cleanUsername}`);

      if (!res.ok) {
        throw new Error("User not found or GitHub API error");
      }

      const data = await res.json();

      if (data.length === 0) {
        setError("❌ No repositories found for this user.");
      } else {
        setRepos(data);
      }
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">📂 GitHub Dashboard</h1>

      {/* Input + Button */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border p-2 rounded w-64"
        />
        <button
          onClick={fetchReadmes}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Fetch READMEs
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <p className="text-red-600 font-semibold mb-4">{error}</p>
      )}

      {/* Loading */}
      {loading && <p className="text-gray-600">⏳ Loading...</p>}

      {/* Repo Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {repos.map((repo) => (
          <div key={repo.name} className="border p-4 rounded-lg shadow bg-white">
            <h2 className="text-xl font-semibold mb-2">{repo.name}</h2>
            <div className="prose max-w-none overflow-y-auto h-64 p-2 border rounded bg-gray-50">
              <ReactMarkdown>{repo.readme}</ReactMarkdown>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
