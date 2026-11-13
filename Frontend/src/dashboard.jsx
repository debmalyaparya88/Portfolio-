
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "./api";

export default function Dashboard() {
  const [portfolio, setPortfolio] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/portfolio/me")
      .then((res) => setPortfolio(res.data.portfolio))
      .catch((err) => {
        setError(err.response?.data?.message || "Unable to load portfolio");
        if (err.response?.status === 401) navigate("/login");
      });
  }, [navigate]);

  async function savePortfolio(e) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const res = await api.put("/portfolio/me", {
        headline: portfolio.headline,
        about: portfolio.about,
        skills: portfolio.skills,
      });

      setPortfolio(res.data.portfolio);
      alert("Portfolio saved successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save portfolio");
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    try {
      await api.post("/auth/logout");
      navigate("/login");
    } catch {
      setError("Logout failed. Please try again.");
    }
  }

  if (!portfolio) {
    return <main className="dashboard"><p>{error || "Loading portfolio..."}</p></main>;
  }

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <h1>My Portfolio Dashboard</h1>
        <button type="button" onClick={logout}>Logout</button>
      </header>

      <form className="editor" onSubmit={savePortfolio}>
        <label>Professional headline</label>
        <input
          value={portfolio.headline || ""}
          onChange={(e) =>
            setPortfolio({ ...portfolio, headline: e.target.value })
          }
        />

        <label>About me</label>
        <textarea
          value={portfolio.about || ""}
          onChange={(e) =>
            setPortfolio({ ...portfolio, about: e.target.value })
          }
        />

        <label>Skills (comma-separated)</label>
        <input
          value={(portfolio.skills || []).join(", ")}
          onChange={(e) =>
            setPortfolio({
              ...portfolio,
              skills: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
            })
          }
        />

        {error && <p className="error">{error}</p>}

        <button disabled={saving}>
          {saving ? "Saving..." : "Save Portfolio"}
        </button>
      </form>
    </main>
  );
}
