

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { apiRequest } from "../../../lib/api-client";
import { createMatch } from "../match.service";

import "../Match.css";

function CreateMatch() {
  const navigate = useNavigate();

  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingTeams, setFetchingTeams] = useState(true);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    team1: "",
    team2: "",
    matchDate: "",
    venue: "",
    status: "scheduled",
  });

  // Fetch teams
  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const response = await apiRequest("/teams");
        setTeams(response.data || []);
      } catch (err) {
        setError(err.message || "Failed to load teams");
      } finally {
        setFetchingTeams(false);
      }
    };

    fetchTeams();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.team1 === formData.team2) {
      setError("Please select two different teams");
      return;
    }

    try {
      setLoading(true);

      await createMatch({
        ...formData,
        matchDate: new Date(formData.matchDate).toISOString(),
      });

      alert("Match created successfully");
      navigate("/matches");
    } catch (err) {
      setError(err.message || "Failed to create match");
    } finally {
      setLoading(false);
    }
  };

  if (fetchingTeams) {
    return <p className="match-message">Loading teams...</p>;
  }

  return (
    <div className="match-form-page">
      <form className="match-form" onSubmit={handleSubmit}>
        <h1>Create IPL Match</h1>
        <p>Schedule a new match between two IPL teams.</p>

        {error && <div className="match-error">{error}</div>}

        <div className="form-group">
          <label>Team 1</label>
          <select
            name="team1"
            value={formData.team1}
            onChange={handleChange}
            required
          >
            <option value="">Select Team 1</option>

            {teams.map((team) => (
              <option key={team._id} value={team._id}>
                {team.name} ({team.shortName})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Team 2</label>
          <select
            name="team2"
            value={formData.team2}
            onChange={handleChange}
            required
          >
            <option value="">Select Team 2</option>

            {teams
              .filter((team) => team._id !== formData.team1)
              .map((team) => (
                <option key={team._id} value={team._id}>
                  {team.name} ({team.shortName})
                </option>
              ))}
          </select>
        </div>

        <div className="form-group">
          <label>Match Date and Time</label>
          <input
            type="datetime-local"
            name="matchDate"
            value={formData.matchDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Venue</label>
          <input
            type="text"
            name="venue"
            value={formData.venue}
            onChange={handleChange}
            placeholder="Enter stadium name"
            required
          />
        </div>

        <div className="form-group">
          <label>Match Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="scheduled">Scheduled</option>
            <option value="live">Live</option>
          </select>
        </div>

        <button type="submit" disabled={loading || teams.length < 2}>
          {loading ? "Creating..." : "Create Match"}
        </button>

        {teams.length < 2 && (
          <p className="match-error">
            You need at least two teams before creating a match.
          </p>
        )}
      </form>
    </div>
  );
}

export default CreateMatch;
