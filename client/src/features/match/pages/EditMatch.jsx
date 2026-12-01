
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { apiRequest } from "../../../lib/api-client";
import {
  getMatchById,
  updateMatch,
} from "../match.service";

import "../Match.css";

const initialForm = {
  team1: "",
  team2: "",
  matchDate: "",
  venue: "",
  status: "scheduled",
  tossWinner: "",
  tossDecision: "",
  team1Score: { runs: 0, wickets: 0, overs: 0 },
  team2Score: { runs: 0, wickets: 0, overs: 0 },
  winner: "",
  resultSummary: "",
};

function EditMatch() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [teams, setTeams] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [teamResponse, matchResponse] = await Promise.all([
          apiRequest("/teams"),
          getMatchById(id),
        ]);

        setTeams(teamResponse.data || []);

        const match = matchResponse.data;

        const toLocalDateTime = (date) => {
          const localDate = new Date(date);
          const offset = localDate.getTimezoneOffset() * 60000;

          return new Date(localDate.getTime() - offset)
            .toISOString()
            .slice(0, 16);
        };

        setFormData({
          team1: match.team1?._id || "",
          team2: match.team2?._id || "",
          matchDate: toLocalDateTime(match.matchDate),
          venue: match.venue || "",
          status: match.status || "scheduled",
          tossWinner: match.tossWinner?._id || "",
          tossDecision: match.tossDecision || "",
          team1Score: {
            runs: match.team1Score?.runs ?? 0,
            wickets: match.team1Score?.wickets ?? 0,
            overs: match.team1Score?.overs ?? 0,
          },
          team2Score: {
            runs: match.team2Score?.runs ?? 0,
            wickets: match.team2Score?.wickets ?? 0,
            overs: match.team2Score?.overs ?? 0,
          },
          winner: match.winner?._id || "",
          resultSummary: match.resultSummary || "",
        });
      } catch (err) {
        setError(err.message || "Failed to load match");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleScoreChange = (teamKey, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [teamKey]: {
        ...prev[teamKey],
        [field]: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.team1 === formData.team2) {
      setError("Please select two different teams.");
      return;
    }

    if (
      formData.tossWinner &&
      ![formData.team1, formData.team2].includes(formData.tossWinner)
    ) {
      setError("Toss winner must be one of the playing teams.");
      return;
    }

    if (
      formData.winner &&
      ![formData.team1, formData.team2].includes(formData.winner)
    ) {
      setError("Winner must be one of the playing teams.");
      return;
    }

    if (formData.status === "completed" && !formData.winner) {
      setError("Please select the winning team for a completed match.");
      return;
    }

    const payload = {
      ...formData,
      matchDate: new Date(formData.matchDate).toISOString(),
      tossWinner: formData.tossWinner || null,
      tossDecision: formData.tossWinner ? formData.tossDecision : null,
      winner: formData.winner || null,
      team1Score: {
        runs: Number(formData.team1Score.runs),
        wickets: Number(formData.team1Score.wickets),
        overs: Number(formData.team1Score.overs),
      },
      team2Score: {
        runs: Number(formData.team2Score.runs),
        wickets: Number(formData.team2Score.wickets),
        overs: Number(formData.team2Score.overs),
      },
    };

    try {
      setSaving(true);
      await updateMatch(id, payload);
      alert("Match updated successfully.");
      navigate(`/matches/${id}`);
    } catch (err) {
      setError(err.message || "Failed to update match");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="match-message">Loading match...</p>;
  }

  if (error && !formData.team1) {
    return <p className="match-error">{error}</p>;
  }

  const playingTeams = teams.filter(
    (team) => [formData.team1, formData.team2].includes(team._id)
  );

  return (
    <div className="match-form-page">
      <form className="match-form" onSubmit={handleSubmit}>
        <h1>Edit IPL Match</h1>
        <p>Update match details and score information.</p>

        {error && <div className="match-error">{error}</div>}

        <label>Team 1</label>
        <select name="team1" value={formData.team1} onChange={handleChange} required>
          <option value="">Select Team 1</option>
          {teams.map((team) => (
            <option key={team._id} value={team._id}>
              {team.name} ({team.shortName})
            </option>
          ))}
        </select>

        <label>Team 2</label>
        <select name="team2" value={formData.team2} onChange={handleChange} required>
          <option value="">Select Team 2</option>
          {teams.filter((team) => team._id !== formData.team1).map((team) => (
            <option key={team._id} value={team._id}>
              {team.name} ({team.shortName})
            </option>
          ))}
        </select>

        <label>Match Date and Time</label>
        <input
          type="datetime-local"
          name="matchDate"
          value={formData.matchDate}
          onChange={handleChange}
          required
        />

        <label>Venue</label>
        <input
          name="venue"
          value={formData.venue}
          onChange={handleChange}
          required
        />

        <label>Status</label>
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="scheduled">Scheduled</option>
          <option value="live">Live</option>
          <option value="completed">Completed</option>
          <option value="abandoned">Abandoned</option>
        </select>

        <h3>Toss Information</h3>

        <label>Toss Winner</label>
        <select name="tossWinner" value={formData.tossWinner} onChange={handleChange}>
          <option value="">Not decided</option>
          {playingTeams.map((team) => (
            <option key={team._id} value={team._id}>{team.name}</option>
          ))}
        </select>

        <label>Toss Decision</label>
        <select
          name="tossDecision"
          value={formData.tossDecision}
          onChange={handleChange}
          disabled={!formData.tossWinner}
        >
          <option value="">Select decision</option>
          <option value="bat">Bat</option>
          <option value="bowl">Bowl</option>
        </select>

        <h3>Team 1 Score</h3>
        {["runs", "wickets", "overs"].map((field) => (
          <div key={field}>
            <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
            <input
              type="number"
              min="0"
              max={field === "wickets" ? "10" : undefined}
              step={field === "overs" ? "0.1" : "1"}
              value={formData.team1Score[field]}
              onChange={(e) => handleScoreChange("team1Score", field, e.target.value)}
            />
          </div>
        ))}

        <h3>Team 2 Score</h3>
        {["runs", "wickets", "overs"].map((field) => (
          <div key={field}>
            <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
            <input
              type="number"
              min="0"
              max={field === "wickets" ? "10" : undefined}
              step={field === "overs" ? "0.1" : "1"}
              value={formData.team2Score[field]}
              onChange={(e) => handleScoreChange("team2Score", field, e.target.value)}
            />
          </div>
        ))}

        <h3>Match Result</h3>

        <label>Winner</label>
        <select
          name="winner"
          value={formData.winner}
          onChange={handleChange}
          disabled={formData.status !== "completed"}
        >
          <option value="">Select Winner</option>
          {playingTeams.map((team) => (
            <option key={team._id} value={team._id}>{team.name}</option>
          ))}
        </select>

        <label>Result Summary</label>
        <textarea
          name="resultSummary"
          value={formData.resultSummary}
          onChange={handleChange}
          placeholder="Example: CSK won by 5 runs"
        />

        <button type="submit" disabled={saving}>
          {saving ? "Updating..." : "Update Match"}
        </button>
      </form>
    </div>
  );
}

export default EditMatch;
